import { Component } from '@angular/core';
import { FormularioVentaComponent } from '../components/formulario-venta.component';
import { ListadoVentasComponent } from '../components/listado-ventas.component';

/**
 * Página Principal de Ventas
 * Contenedor que integra el formulario de venta y el listado de ventas
 */
@Component({
  selector: 'app-ventas-page',
  standalone: true,
  imports: [FormularioVentaComponent, ListadoVentasComponent],
  template: `
    <div class="ventas-page">
      <div class="contenedor">
        <header class="header">
          <h1>🛒 Sistema de Transacción de Venta</h1>
          <p class="subtitulo">Gestiona tus ventas con datos almacenados en memoria</p>
        </header>

        <div class="grid-container">
          <section class="seccion-formulario">
            <app-formulario-venta></app-formulario-venta>
          </section>

          <section class="seccion-listado">
            <app-listado-ventas></app-listado-ventas>
          </section>
        </div>

        <footer class="footer">
          <p>© 2026 Sistema de Ventas | Datos en Memoria | Arquitectura Limpia</p>
        </footer>
      </div>
    </div>
  `,
  styles: [`
    .ventas-page {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      padding: 20px;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    .contenedor {
      max-width: 1200px;
      margin: 0 auto;
    }

    .header {
      text-align: center;
      color: white;
      margin-bottom: 40px;
      animation: slideDown 0.5s ease-in-out;
    }

    .header h1 {
      font-size: 36px;
      margin: 0 0 10px 0;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
    }

    .subtitulo {
      font-size: 16px;
      margin: 0;
      opacity: 0.95;
    }

    @keyframes slideDown {
      from {
        opacity: 0;
        transform: translateY(-20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .grid-container {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-bottom: 40px;
      animation: fadeIn 0.6s ease-in-out 0.2s both;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .seccion-formulario,
    .seccion-listado {
      background-color: white;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      overflow: hidden;
    }

    .footer {
      text-align: center;
      color: white;
      padding: 20px;
      opacity: 0.8;
      font-size: 14px;
    }

    .footer p {
      margin: 0;
    }

    @media (max-width: 992px) {
      .grid-container {
        grid-template-columns: 1fr;
      }

      .header h1 {
        font-size: 28px;
      }
    }

    @media (max-width: 768px) {
      .ventas-page {
        padding: 10px;
      }

      .header h1 {
        font-size: 24px;
      }

      .header {
        margin-bottom: 20px;
      }
    }
  `]
})
export class VentasPageComponent {}
