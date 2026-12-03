"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { GrainImageProps } from "@/types/media";
import styles from "./grain-image.module.scss";

gsap.registerPlugin(ScrollTrigger);

const ease = gsap.parseEase("power3.out");

function createRenderer(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  step: number,
  grain: number,
) {
  // Match CSS pixels on touch devices to keep simultaneous mockup reveals lightweight.
  const maxDpr = window.matchMedia("(pointer: coarse)").matches ? 1 : 2;
  const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
  const width = (canvas.width = Math.round(image.clientWidth * dpr));
  const height = (canvas.height = Math.round(image.clientHeight * dpr));
  const sample = document.createElement("canvas");
  sample.width = width;
  sample.height = height;

  const sampleContext = sample.getContext("2d", { willReadFrequently: true });
  const context = canvas.getContext("2d");
  if (!sampleContext || !context || !width || !height) return;

  // Match the displayed crop, including the work grid's fill and contain overrides.
  const { objectFit, objectPosition } = getComputedStyle(image);
  const horizontalScale = width / image.naturalWidth;
  const verticalScale = height / image.naturalHeight;
  const scale =
    objectFit === "contain"
      ? Math.min(horizontalScale, verticalScale)
      : Math.max(horizontalScale, verticalScale);
  const drawWidth = objectFit === "fill" ? width : image.naturalWidth * scale;
  const drawHeight =
    objectFit === "fill" ? height : image.naturalHeight * scale;
  const [positionX, positionY] = objectPosition
    .split(" ")
    .map((value) => parseFloat(value) / 100);
  const offsetX = (width - drawWidth) * (positionX ?? 0.5);
  const offsetY = (height - drawHeight) * (positionY ?? 0.5);

  let pixels;
  try {
    sampleContext.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
    pixels = sampleContext.getImageData(0, 0, width, height).data;
  } finally {
    sample.width = 0;
    sample.height = 0;
  }
  const spacing = Math.max(2, Math.round(step * dpr));
  const size = Math.max(2, Math.round(grain * dpr));
  const centerX = width / 2;
  const centerY = height / 2;
  const jitterX = width * 0.72;
  const jitterY = height * 0.65;
  const grains: {
    x: number;
    y: number;
    startX: number;
    startY: number;
    delay: number;
    color: number;
  }[] = [];

  for (let y = 0; y < height; y += spacing) {
    for (let x = 0; x < width; x += spacing) {
      const index = (y * width + x) * 4;
      if (pixels[index + 3] < 60) continue;

      const zoom = 1.35 + Math.random() * 4.05;
      grains.push({
        x,
        y,
        startX:
          centerX + (x - centerX) * zoom + (Math.random() - 0.5) * jitterX,
        startY:
          centerY + (y - centerY) * zoom + (Math.random() - 0.5) * jitterY,
        delay: Math.random() * 0.4,
        color:
          pixels[index] | (pixels[index + 1] << 8) | (pixels[index + 2] << 16),
      });
    }
  }

  if (!grains.length) return;

  const frame = context.createImageData(width, height);
  const buffer = new Uint32Array(frame.data.buffer);
  const amplitude = dpr * 16;

  return (progress: number) => {
    buffer.fill(0);
    for (const { x, y, startX, startY, delay, color } of grains) {
      const p = Math.min(1, Math.max(0, (progress - delay) / 0.6));
      if (p <= 0) continue;

      const e = ease(p);
      const wobble = Math.sin(p * 9 + startX * 0.37) * amplitude * (1 - e);
      const drawX = Math.trunc(startX + (x - startX) * e);
      const drawY = Math.trunc(startY + (y - startY) * e + wobble);
      if (
        drawX < 0 ||
        drawY < 0 ||
        drawX > width - size ||
        drawY > height - size
      )
        continue;

      const alpha = Math.trunc(Math.min(1, p * 2.2) * 255);
      const rgba = (color | (alpha << 24)) >>> 0;
      for (let row = 0; row < size; row++) {
        const offset = (drawY + row) * width + drawX;
        for (let column = 0; column < size; column++)
          buffer[offset + column] = rgba;
      }
    }
    context.putImageData(frame, 0, 0);
  };
}

export default function GrainImage({
  src,
  alt,
  sizes = "(max-width: 768px) 50vw, 33vw",
  step = 2.6,
  grain = 1.7,
  delay = 0,
}: GrainImageProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failedSource, setFailedSource] = useState<string>();

  useEffect(() => {
    if (!wrapperRef.current || !imageRef.current || !canvasRef.current) return;
    const wrapper = wrapperRef.current;
    const image = imageRef.current;
    const canvas = canvasRef.current;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const card = wrapper.closest("[data-grain-trigger]") ?? wrapper;
    const mockup = wrapper.closest<HTMLElement>("[data-grain-mockup]");
    let trigger: ScrollTrigger | undefined;
    let timeline: gsap.core.Timeline | undefined;
    let decoding = false;
    let finished = false;
    let disposed = false;

    function stopObserving() {
      sizeObserver.disconnect();
      viewportObserver.disconnect();
      trigger?.kill();
      trigger = undefined;
    }

    function resetLayers() {
      gsap.set([image, canvas], { clearProps: "opacity" });
      mockup?.style.removeProperty("--grain-frame-opacity");
      canvas.width = 0;
      canvas.height = 0;
    }

    function showImage() {
      finished = true;
      stopObserving();
      timeline?.kill();
      timeline = undefined;
      gsap.set(image, { opacity: 1 });
      gsap.set(canvas, { opacity: 0 });
      if (mockup) gsap.set(mockup, { "--grain-frame-opacity": 1 });
      canvas.width = 0;
      canvas.height = 0;
    }

    function canReveal() {
      if (
        disposed ||
        finished ||
        timeline ||
        !image.complete ||
        !wrapper.clientWidth
      ) {
        return false;
      }
      const bounds = card.getBoundingClientRect();
      return bounds.bottom > 0 && bounds.top <= window.innerHeight * 0.85;
    }

    async function playIfReady() {
      if (decoding || !canReveal()) return;
      if (!image.naturalWidth) {
        showImage();
        return;
      }

      const currentSrc = image.currentSrc;
      decoding = true;
      try {
        await image.decode();
      } catch {
        // Decoding can be interrupted when the browser switches responsive sources.
      } finally {
        decoding = false;
      }
      if (!canReveal()) return;
      if (image.currentSrc !== currentSrc) {
        void playIfReady();
        return;
      }

      let render;
      try {
        render = createRenderer(canvas, image, step, grain);
      } catch {
        // Keep a visible reveal when the browser cannot sample the image.
      }

      const crossfade = {
        duration: render ? 0.35 : 0.55,
        ease: "power1.inOut",
      };
      timeline = gsap.timeline({ delay, onComplete: showImage });
      if (render) {
        const state = { progress: 0 };
        timeline.to(state, {
          progress: 1,
          duration: 1.1,
          ease: "none",
          onUpdate: () => render(state.progress),
        });
      }
      timeline
        .to(image, { opacity: 1, ...crossfade })
        .to(canvas, { opacity: 0, ...crossfade }, "<");

      if (mockup) {
        timeline.to(mockup, { "--grain-frame-opacity": 1, ...crossfade }, "<");
      }
    }

    function syncVisibility() {
      if (!wrapper.clientWidth) {
        if (timeline) {
          timeline.kill();
          timeline = undefined;
          resetLayers();
        }
        trigger?.kill();
        trigger = undefined;
        return;
      }
      if (trigger || finished) return;

      const nextTrigger = ScrollTrigger.create({
        trigger: card,
        start: "top 85%",
        end: "bottom top",
        onEnter: playIfReady,
        onEnterBack: playIfReady,
        onUpdate: playIfReady,
        onRefresh: playIfReady,
      });
      if (finished) {
        nextTrigger.kill();
        return;
      }
      trigger = nextTrigger;
      playIfReady();
    }

    function onMotionChange() {
      if (reducedMotion.matches) showImage();
    }

    // Recheck actual visibility when a touch scroll or browser toolbar moves the viewport.
    const viewportObserver = new IntersectionObserver(playIfReady, {
      rootMargin: `0px 0px -${Math.round(window.innerHeight * 0.15)}px 0px`,
    });
    // Selected and All work share the page, but their cards alternate visibility.
    const sizeObserver = new ResizeObserver(syncVisibility);
    if (reducedMotion.matches) {
      showImage();
    } else {
      viewportObserver.observe(card);
      sizeObserver.observe(wrapper);
      syncVisibility();
    }
    image.addEventListener("load", playIfReady);
    image.addEventListener("error", showImage);
    reducedMotion.addEventListener("change", onMotionChange);

    return () => {
      disposed = true;
      stopObserving();
      timeline?.kill();
      resetLayers();
      image.removeEventListener("load", playIfReady);
      image.removeEventListener("error", showImage);
      reducedMotion.removeEventListener("change", onMotionChange);
    };
  }, [src, step, grain, delay]);

  return (
    <div ref={wrapperRef} className={styles.wrapper} data-grain-image>
      <Image
        ref={imageRef}
        className={styles.image}
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        unoptimized={failedSource === src}
        onError={() => setFailedSource(src)}
      />
      <canvas
        ref={canvasRef}
        className={styles.canvas}
        width={0}
        height={0}
        aria-hidden="true"
      />
    </div>
  );
}
