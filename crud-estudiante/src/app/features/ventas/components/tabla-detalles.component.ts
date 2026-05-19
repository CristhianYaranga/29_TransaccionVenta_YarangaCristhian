import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DetalleVenta } from '../../../shared/models';

/**
 * Componente de Tabla Dinámica
 * Muestra los detalles de productos agregados a una venta
 * Permite eliminar productos y calcula automáticamente los subtotales
 */
@Component({
  selector: 'app-tabla-detalles',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="tabla-container">
      <div *ngIf="detalles.length === 0" class="mensaje-vacio">
        <p>No hay productos agregados. Agrega al menos uno para continuar.</p>
      </div>

      <table *ngIf="detalles.length > 0" class="tabla-detalles">
        <thead>
          <tr>
            <th>Producto</th>
            <th>Cantidad</th>
            <th>Precio Unitario</th>
            <th>Subtotal</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let detalle of detalles; let i = index" [attr.data-index]="i">
            <td>{{ detalle.nombreProducto }}</td>
            <td class="cantidad">{{ detalle.cantidad }}</td>
            <td class="precio">S/ {{ detalle.precioUnitario.toFixed(2) }}</td>
            <td class="subtotal">S/ {{ detalle.subtotal.toFixed(2) }}</td>
            <td class="acciones">
              <button 
                class="btn-eliminar"
                (click)="eliminarProducto(i)"
                title="Eliminar producto">
                ✕ Eliminar
              </button>
            </td>
          </tr>
        </tbody>
      </table>

      <div *ngIf="detalles.length > 0" class="resumen-totales">
        <div class="total-item">
          <span>Cantidad de Productos:</span>
          <strong>{{ cantidadProductos }}</strong>
        </div>
        <div class="total-item total-general">
          <span>Total General:</span>
          <strong>S/ {{ totalGeneral.toFixed(2) }}</strong>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .tabla-container {
      margin-top: 20px;
      padding: 15px;
      background-color: #f9f9f9;
      border-radius: 8px;
      border: 1px solid #ddd;
    }

    .mensaje-vacio {
      text-align: center;
      padding: 30px 20px;
      color: #999;
      font-style: italic;
    }

    .tabla-detalles {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 20px;
      background-color: white;
    }

    .tabla-detalles thead {
      background-color: #4CAF50;
      color: white;
    }

    .tabla-detalles th {
      padding: 12px;
      text-align: left;
      font-weight: 600;
    }

    .tabla-detalles td {
      padding: 12px;
      border-bottom: 1px solid #ddd;
    }

    .tabla-detalles tbody tr:hover {
      background-color: #f5f5f5;
    }

    .cantidad,
    .precio,
    .subtotal {
      text-align: right;
    }

    .acciones {
      text-align: center;
    }

    .btn-eliminar {
      background-color: #f44336;
      color: white;
      border: none;
      padding: 8px 12px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      transition: background-color 0.3s;
    }

    .btn-eliminar:hover {
      background-color: #d32f2f;
    }

    .resumen-totales {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15px;
      background-color: #e8f5e9;
      border-radius: 4px;
      border-left: 4px solid #4CAF50;
    }

    .total-item {
      font-size: 16px;
      display: flex;
      gap: 10px;
      align-items: center;
    }

    .total-item strong {
      font-size: 18px;
      color: #4CAF50;
    }

    .total-general {
      justify-content: flex-end;
    }

    .total-general strong {
      font-size: 22px;
      color: #2e7d32;
    }
  `]
})
export class TabladetallesComponent implements OnChanges {
  @Input() detalles: DetalleVenta[] = [];
  @Output() productoEliminado = new EventEmitter<number>();

  totalGeneral = 0;
  cantidadProductos = 0;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['detalles']) {
      this.calcularTotales();
    }
  }

  /**
   * Calcula automáticamente los totales
   */
  private calcularTotales(): void {
    this.totalGeneral = this.detalles.reduce((sum, detalle) => sum + detalle.subtotal, 0);
    this.cantidadProductos = this.detalles.length;
  }

  /**
   * Elimina un producto de la lista de detalles
   */
  eliminarProducto(index: number): void {
    this.productoEliminado.emit(index);
  }
}
