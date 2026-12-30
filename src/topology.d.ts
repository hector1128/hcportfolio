declare module "p5/lib/p5.min" {
  const p5: new (...args: never[]) => object;
  export default p5;
}

declare module "vanta/dist/vanta.topology.min" {
  type Options = {
    el: HTMLElement;
    p5: typeof import("p5/lib/p5.min").default;
    color: number;
    backgroundColor: number;
    mouseControls: boolean;
    touchControls: boolean;
    gyroControls: boolean;
    minWidth: number;
    minHeight: number;
    scale: number;
    scaleMobile: number;
  };
  export default function topology(options: Options): { resize(): void; destroy(): void };
}
