import { Component, signal } from '@angular/core';
import {
  ButtonDirective,
  ModalBodyComponent,
  ModalComponent,
  ModalFooterComponent,
  ModalHeaderComponent,
  ModalTitleDirective,
} from '@coreui/angular';

export interface ConfirmOptions {
  readonly title: string;
  readonly message: string;
  readonly confirmLabel: string;
}

@Component({
  imports: [
    ButtonDirective,
    ModalBodyComponent,
    ModalComponent,
    ModalFooterComponent,
    ModalHeaderComponent,
    ModalTitleDirective,
  ],
  selector: 'app-confirm-dialog',
  template: `
    <c-modal
      alignment="center"
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-message"
      [visible]="visible()"
      (visibleChange)="onVisibleChange($event)"
    >
      <c-modal-header>
        <h2 cModalTitle id="confirm-dialog-title" class="fs-5">{{ options()?.title }}</h2>
      </c-modal-header>
      <c-modal-body>
        <p id="confirm-dialog-message" class="mb-0">{{ options()?.message }}</p>
      </c-modal-body>
      <c-modal-footer>
        <!-- CoreUI focuses the first control of the modal, so "Cancelar" must stay first. -->
        <button type="button" cButton color="secondary" variant="outline" (click)="close(false)">
          Cancelar
        </button>
        <button type="button" cButton color="danger" (click)="close(true)">
          {{ options()?.confirmLabel }}
        </button>
      </c-modal-footer>
    </c-modal>
  `,
})
export class ConfirmDialog {
  private resolve: ((confirmed: boolean) => void) | null = null;

  protected readonly visible = signal(false);
  protected readonly options = signal<ConfirmOptions | null>(null);

  open(options: ConfirmOptions): Promise<boolean> {
    this.resolve?.(false);
    this.options.set(options);
    this.visible.set(true);

    return new Promise((resolve) => {
      this.resolve = resolve;
    });
  }

  protected close(confirmed: boolean): void {
    this.visible.set(false);
    this.resolve?.(confirmed);
    this.resolve = null;
  }

  /** Escape and a click outside also cancel. */
  protected onVisibleChange(visible: boolean): void {
    if (!visible && this.visible()) {
      this.close(false);
    }
  }
}
