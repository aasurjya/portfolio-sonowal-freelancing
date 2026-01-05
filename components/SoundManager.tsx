"use client";

import { useEffect, useRef } from "react";

class SoundController {
  private context: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscillators: Map<string, OscillatorNode> = new Map();
  private isInitialized = false;

  constructor() {
    if (typeof window !== "undefined") {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      this.context = new AudioContextClass();
      this.masterGain = this.context.createGain();
      this.masterGain.connect(this.context.destination);
      this.masterGain.gain.value = 0.3; // Lower master volume for subtlety
    }
  }

  async init() {
    if (this.isInitialized || !this.context) return;

    if (this.context.state === "suspended") {
      await this.context.resume();
    }
    this.isInitialized = true;
  }

  playHoverSound() {
    if (!this.context || !this.masterGain) return;

    const osc = this.context.createOscillator();
    const gain = this.context.createGain();
    const filter = this.context.createBiquadFilter();

    // Subtle, low-frequency hum/click
    osc.type = "sine";
    osc.frequency.setValueAtTime(150, this.context.currentTime);
    osc.frequency.exponentialRampToValueAtTime(
      40,
      this.context.currentTime + 0.15,
    );

    // Low-pass filter for warmth
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(800, this.context.currentTime);

    // Envelope
    gain.gain.setValueAtTime(0, this.context.currentTime);
    gain.gain.linearRampToValueAtTime(0.15, this.context.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      this.context.currentTime + 0.15,
    );

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start();
    osc.stop(this.context.currentTime + 0.2);
  }

  playClickSound() {
    if (!this.context || !this.masterGain) return;

    const osc = this.context.createOscillator();
    const gain = this.context.createGain();

    // Sharper, higher click
    osc.type = "triangle";
    osc.frequency.setValueAtTime(800, this.context.currentTime);
    osc.frequency.exponentialRampToValueAtTime(
      100,
      this.context.currentTime + 0.1,
    );

    gain.gain.setValueAtTime(0, this.context.currentTime);
    gain.gain.linearRampToValueAtTime(0.1, this.context.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      this.context.currentTime + 0.1,
    );

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start();
    osc.stop(this.context.currentTime + 0.15);
  }

  playAmbientDrone() {
    if (!this.context || !this.masterGain || this.oscillators.has("drone"))
      return;

    const osc = this.context.createOscillator();
    const gain = this.context.createGain();
    const lfo = this.context.createOscillator();
    const lfoGain = this.context.createGain();

    // Very deep, atmospheric drone
    osc.type = "sine";
    osc.frequency.setValueAtTime(40, this.context.currentTime); // Low bass

    // Subtle volume modulation (breathing effect)
    lfo.type = "sine";
    lfo.frequency.setValueAtTime(0.1, this.context.currentTime); // Slow breathing
    lfoGain.gain.value = 0.02; // Minimal modulation depth

    gain.gain.value = 0.05; // Very quiet background

    lfo.connect(lfoGain);
    lfoGain.connect(gain.gain);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start();
    lfo.start();

    this.oscillators.set("drone", osc);
  }
}

export const soundManager = new SoundController();

export default function SoundManager() {
  const initialized = useRef(false);

  useEffect(() => {
    const handleInteraction = () => {
      if (!initialized.current) {
        soundManager.init().then(() => {
          soundManager.playAmbientDrone();
        });
        initialized.current = true;
      }
    };

    const handleHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("a, button, .hover-trigger")) {
        soundManager.playHoverSound();
      }
    };

    const handleClick = () => {
      soundManager.playClickSound();
    };

    window.addEventListener("click", handleInteraction, { once: true });
    window.addEventListener("mouseover", handleHover);
    window.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("click", handleInteraction);
      window.removeEventListener("mouseover", handleHover);
      window.removeEventListener("click", handleClick);
    };
  }, []);

  return null;
}
