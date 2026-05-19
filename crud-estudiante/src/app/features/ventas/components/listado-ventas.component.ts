import { Component, OnInit, OnDestroy, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgZone } from '@angular/core';
import { VentasService } from '../../../core/services/ventas.service';
import { Venta } from '../../../shared/models';

/**
 * Componente de Listado de Ventas
 * Muestra todas las ventas registradas en el sistema
 */
@Component({
  selector: 'app-listado-ventas',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="listado-container">
      <h2>📊 Historial de Ventas</h2>

      <!-- Controles -->
      <div class="controles">
        <button (click)="recargarVentas()" class="btn-recargar" [disabled]="cargando">
          {{ cargando ? '⏳ Cargando...' : '🔄 Recargar' }}
        </button>
        <span *ngIf="ventas.length > 0" class="info-total">
          Total de ventas: <strong>{{ ventas.length }}</strong>
        </span>
      </div>

      <!-- Mensaje de vacío -->
      <div *ngIf="ventas.length === 0 && !cargando" class="mensaje-vacio">
        <p>No hay ventas registradas aún. ¡Crea una nueva venta para comenzar!</p>
      </div>

      <!-- Tabla de ventas -->
      <table *ngIf="ventas.length > 0" class="tabla-ventas">
        <thead>
          <tr>
            <th>ID</th>
            <th>Cliente</th>
            <th>Fecha</th>
            <th>Productos</th>
            <th>Total (S/)</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let venta of ventas" class="fila-venta" [attr.data-id]="venta.id">
            <td class="id"><strong>#{{ venta.id }}</strong></td>
            <td class="cliente">{{ venta.nombreCliente }}</td>
            <td class="fecha">{{ formatearFecha(venta.fecha) }}</td>
            <td class="productos">{{ venta.cantidadProductos }}</td>
            <td class="total">S/ {{ venta.totalGeneral.toFixed(2) }}</td>
            <td class="estado">
              <span class="badge" [ngClass]="'badge-' + venta.estado">
                {{ venta.estado | uppercase }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Resumen estadístico -->
      <div *ngIf="ventas.length > 0" class="resumen-estadistico">
        <div class="estadistica">
          <span class="label">Total de Ventas:</span>
          <span class="valor">{{ ventas.length }}</span>
        </div>
        <div class="estadistica">
          <span class="label">Monto Total Vendido:</span>
          <span class="valor">S/ {{ calcularTotalVendido().toFixed(2) }}</span>
        </div>
        <div class="estadistica">
          <span class="label">Promedio por Venta:</span>
          <span class="valor">S/ {{ calcularPromedioPorVenta().toFixed(2) }}</span>
        </div>
        <div class="estadistica">
          <span class="label">Productos Vendidos:</span>
          <span class="valor">{{ calcularTotalProductos() }}</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .listado-container {
      max-width: 1000px;
      margin: 0 auto;
      padding: 20px;
      background-color: #fff;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    h2 {
      color: #333;
      margin-bottom: 20px;
      border-bottom: 3px solid #2196F3;
      padding-bottom: 10px;
    }

    .controles {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      padding: 15px;
      background-color: #f9f9f9;
      border-radius: 4px;
    }

    .btn-recargar {
      background-color: #2196F3;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 600;
      transition: background-color 0.3s;
    }

    .btn-recargar:hover:not(:disabled) {
      background-color: #1976D2;
    }

    .btn-recargar:disabled {
      background-color: #ccc;
      cursor: not-allowed;
    }

    .info-total {
      font-size: 16px;
      color: #666;
    }

    .mensaje-vacio {
      text-align: center;
      padding: 60px 20px;
      color: #999;
      font-style: italic;
      background-color: #f9f9f9;
      border-radius: 4px;
      border: 2px dashed #ddd;
    }

    .tabla-ventas {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 20px;
      background-color: white;
    }

    .tabla-ventas thead {
      background-color: #2196F3;
      color: white;
    }

    .tabla-ventas th {
      padding: 14px;
      text-align: left;
      font-weight: 600;
    }

    .tabla-ventas td {
      padding: 12px 14px;
      border-bottom: 1px solid #e0e0e0;
    }

    .tabla-ventas tbody tr:hover {
      background-color: #f5f5f5;
    }

    .tabla-ventas tbody tr:nth-child(even) {
      background-color: #fafafa;
    }

    .id {
      color: #2196F3;
      font-weight: 600;
    }

    .cliente {
      font-weight: 500;
    }

    .fecha {
      color: #666;
      font-size: 14px;
    }

    .productos {
      text-align: center;
      background-color: #e3f2fd;
      font-weight: 600;
      border-radius: 4px;
    }

    .total {
      text-align: right;
      font-weight: 600;
      color: #4CAF50;
      font-size: 16px;
    }

    .estado {
      text-align: center;
    }

    .badge {
      display: inline-block;
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
    }

    .badge-completada {
      background-color: #c8e6c9;
      color: #1b5e20;
    }

    .badge-pendiente {
      background-color: #fff3cd;
      color: #856404;
    }

    .badge-cancelada {
      background-color: #ffcdd2;
      color: #b71c1c;
    }

    .resumen-estadistico {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 15px;
      margin-top: 20px;
      padding: 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 8px;
    }

    .estadistica {
      background-color: rgba(255, 255, 255, 0.95);
      padding: 15px;
      border-radius: 6px;
      text-align: center;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .estadistica .label {
      display: block;
      color: #666;
      font-size: 13px;
      margin-bottom: 8px;
      font-weight: 500;
    }

    .estadistica .valor {
      display: block;
      color: #667eea;
      font-size: 20px;
      font-weight: 700;
    }

    @media (max-width: 768px) {
      .tabla-ventas {
        font-size: 14px;
      }

      .tabla-ventas th,
      .tabla-ventas td {
        padding: 8px 10px;
      }

      .resumen-estadistico {
        grid-template-columns: repeat(2, 1fr);
      }
    }
  `]
})
export class ListadoVentasComponent implements OnInit, OnDestroy {
  private ventasService = inject(VentasService);
  private cdr = inject(ChangeDetectorRef);
  private ngZone = inject(NgZone);
  
  ventas: Venta[] = [];
  cargando = false;
  private eventListener: (() => void) | null = null;

  ngOnInit(): void {
    this.cargarVentas();
    this.escucharNuevasVentas();
  }

  ngOnDestroy(): void {
    if (this.eventListener) {
      window.removeEventListener('ventaRegistrada', this.eventListener as EventListener);
    }
  }

  /**
   * Carga las ventas desde el servicio
   */
  private cargarVentas(): void {
    this.cargando = true;
    console.log('🔄 Cargando ventas...');
    
    this.ventasService.getVentas()
      .then((ventas) => {
        console.log('✅ Ventas cargadas:', ventas.length);
        this.ngZone.run(() => {
          this.ventas = ventas;
          this.cargando = false;
          this.cdr.markForCheck();
        });
      })
      .catch((error) => {
        console.error('❌ Error al cargar ventas:', error);
        this.ngZone.run(() => {
          this.cargando = false;
          this.cdr.markForCheck();
        });
      });
  }

  /**
   * Escucha el evento de nueva venta registrada
   */
  private escucharNuevasVentas(): void {
    this.eventListener = () => {
      this.recargarVentas();
    };
    window.addEventListener('ventaRegistrada', this.eventListener as EventListener);
  }

  /**
   * Recarga la lista de ventas
   */
  recargarVentas(): void {
    this.cargarVentas();
  }

  /**
   * Calcula el total vendido
   */
  calcularTotalVendido(): number {
    return this.ventas.reduce((sum, venta) => sum + venta.totalGeneral, 0);
  }

  /**
   * Calcula el promedio por venta
   */
  calcularPromedioPorVenta(): number {
    if (this.ventas.length === 0) return 0;
    return this.calcularTotalVendido() / this.ventas.length;
  }

  /**
   * Calcula el total de productos vendidos
   */
  calcularTotalProductos(): number {
    return this.ventas.reduce((sum, venta) => sum + venta.cantidadProductos, 0);
  }

  /**
   * Formatea la fecha para visualización
   */
  formatearFecha(fecha: Date): string {
    const date = new Date(fecha);
    return date.toLocaleDateString('es-PE', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
