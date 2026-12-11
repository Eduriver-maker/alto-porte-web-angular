import { Component, Input, output, signal } from '@angular/core';
import { WA } from '../data';
import { Button, Icon, InputField, Label } from './ui';
import { Modal } from './modal';

@Component({
  selector: 'ap-whatsapp-action',
  imports: [Icon],
  templateUrl: './whatsapp-action.html',
})
export class WhatsAppAction {
  @Input() title = 'una propiedad';
  protected notice = false;

  protected get whatsappUrl() {
    return WA
      ? WA + '?text=' + encodeURIComponent(`Hola, me interesa ${this.title}.`)
      : null;
  }
}

@Component({
  selector: 'ap-contact-dialog',
  imports: [Button, Icon, InputField, Label, Modal],
  templateUrl: './contact-dialog.html',
})
export class ContactDialog {
  @Input() title?: string;
  readonly close = output<void>();
  protected readonly status = signal('');
  protected readonly min: string;

  constructor() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    this.min = [
      tomorrow.getFullYear(),
      String(tomorrow.getMonth() + 1).padStart(2, '0'),
      String(tomorrow.getDate()).padStart(2, '0'),
    ].join('-');
  }

  protected async submit(event: SubmitEvent) {
    event.preventDefault();
    const form = new FormData(event.currentTarget as HTMLFormElement);
    const lines = [
      'Solicitud Alto Porte',
      this.title || 'Asesoría inmobiliaria',
      `Nombre: ${form.get('name')}`,
      `Contacto: ${form.get('contact')}`,
    ];
    if (this.title) lines.push(`Fecha preferida: ${form.get('date')}`);
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      this.status.set(
        'Resumen copiado. No se ha enviado ni reservado una visita. El canal de atención está pendiente de conexión.',
      );
    } catch {
      this.status.set(
        'No se pudo copiar. El canal de envío está pendiente de conexión; no se ha enviado ni reservado una visita.',
      );
    }
  }
}
