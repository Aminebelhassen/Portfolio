import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, inject, viewChild } from '@angular/core';

interface Item { text: string; color: string; size: number; speed: number; offset: number; y: number; }

const CODE = '#38bdf8';
const TEST = '#34d399';
const SYMBOLS = [
  { text: '</>', color: CODE },
  { text: '✓', color: TEST },
  { text: '{ }', color: CODE },
  { text: 'GET 200', color: CODE },
  { text: 'test passed', color: TEST },
  { text: '( ) =>', color: CODE },
  { text: 'API', color: CODE },
  { text: 'build success', color: TEST },
  { text: ';', color: CODE },
];
const CONTENT_WIDTH = 1120; // largeur de .container
const EDGE = 12;
const MIN_GAP = 44;

/** Fond décoratif : symboles de code et de test qui montent lentement sur les côtés. */
@Component({
  selector: 'app-code-background',
  standalone: true,
  template: '<canvas #canvas class="code-background" aria-hidden="true"></canvas>',
})
export class CodeBackgroundComponent implements AfterViewInit, OnDestroy {
  private readonly zone = inject(NgZone);
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  private context: CanvasRenderingContext2D | null = null;
  /** Colonnes gauche et droite, chacune triée de haut en bas. */
  private columns: Item[][] = [[], []];
  private nextSymbol = 0;
  private width = 0;
  private height = 0;
  private frame = 0;
  private lastTime = 0;

  ngAfterViewInit(): void {
    this.context = this.canvas().nativeElement.getContext('2d');
    if (!this.context) return;
    // Hors d'Angular : l'animation ne doit pas relancer la détection de changements.
    this.zone.runOutsideAngular(() => {
      // Suit la taille réelle, y compris si le CSS arrive après le premier affichage.
      this.resizeObserver.observe(this.canvas().nativeElement);
      document.addEventListener('visibilitychange', this.updateAnimation);
      this.reducedMotion.addEventListener('change', this.updateAnimation);
      this.updateAnimation();
    });
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.frame);
    this.resizeObserver.disconnect();
    document.removeEventListener('visibilitychange', this.updateAnimation);
    this.reducedMotion.removeEventListener('change', this.updateAnimation);
  }

  private readonly resize = (): void => {
    const canvas = this.canvas().nativeElement;
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height || (width === this.width && height === this.height)) return;

    for (const item of this.columns.flat()) item.y *= height / this.height;
    this.width = width;
    this.height = height;

    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    this.context!.setTransform(ratio, 0, 0, ratio, 0, 0);

    const count = width < 768 ? 3 : Math.min(8, Math.max(4, Math.round(height / 120)));
    if (this.columns[0].length !== count) {
      this.columns = [[], []];
      for (let i = 0; i < count; i++) {
        for (const column of this.columns) column.push(this.createItem(((i + 0.25 + Math.random() * 0.5) * height) / count));
      }
    }
    this.draw();
  };
  private readonly resizeObserver = new ResizeObserver(this.resize);

  private createItem(y: number): Item {
    const symbol = SYMBOLS[this.nextSymbol++ % SYMBOLS.length];
    return { ...symbol, y, size: (this.width < 768 ? 11 : 14) + Math.random() * (this.width < 768 ? 4 : 7), speed: 7 + Math.random() * 6, offset: Math.random() };
  }

  /** Onglet caché ou « réduire les animations » : l'image reste fixe. */
  private readonly updateAnimation = (): void => {
    cancelAnimationFrame(this.frame);
    if (document.hidden || this.reducedMotion.matches) return;
    this.lastTime = performance.now();
    this.frame = requestAnimationFrame(this.animate);
  };

  private readonly animate = (time: number): void => {
    const seconds = Math.min(Math.max(time - this.lastTime, 0), 50) / 1000;
    this.lastTime = time;
    for (const column of this.columns) {
      column.forEach((item, index) => {
        item.y -= item.speed * seconds;
        // Un symbole plus rapide ne passe pas par-dessus celui qui le précède.
        if (index) item.y = Math.max(item.y, column[index - 1].y + MIN_GAP);
      });
      // Sorti par le haut : un nouveau symbole entre par le bas.
      if (column.length && column[0].y < -20) {
        column.shift();
        const last = column[column.length - 1];
        column.push(this.createItem(Math.max(this.height + 20, last.y + this.height / (column.length + 1) / 1.5)));
      }
    }
    this.draw();
    this.frame = requestAnimationFrame(this.animate);
  };

  private draw(): void {
    const context = this.context!;
    context.clearRect(0, 0, this.width, this.height);
    context.textBaseline = 'middle';
    // Marge libre de chaque côté du contenu, ou une bande étroite sur petit écran.
    const band = Math.max((this.width - CONTENT_WIDTH) / 2, Math.min(150, this.width * 0.35));
    this.columns.forEach((column, side) => {
      for (const item of column) {
        context.font = `600 ${item.size}px Consolas, Menlo, monospace`;
        context.fillStyle = item.color;
        const textWidth = context.measureText(item.text).width;
        const inset = EDGE + item.offset * Math.max(0, band - textWidth - 2 * EDGE);
        context.fillText(item.text, side ? this.width - inset - textWidth : inset, item.y);
      }
    });
  }
}
