import { Injectable } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Injectable({
  providedIn: 'root'
})
export class HardwareService {
  async tomarFotoPrenda(): Promise<string | null> {
    try {
      const photo = await Camera.getPhoto({
        quality: 70,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Prompt,
        promptLabelHeader: 'Foto de prenda',
        promptLabelPhoto: 'Elegir de galería',
        promptLabelPicture: 'Tomar foto con cámara'
      });
      return photo.dataUrl ?? null;
    } catch {
      return null;
    }
  }
}
