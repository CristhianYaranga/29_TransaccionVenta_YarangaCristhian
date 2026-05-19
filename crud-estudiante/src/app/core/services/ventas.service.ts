import { Injectable } from '@angular/core';
import { Cliente, Producto, Venta, DetalleVenta } from '../../shared/models';

/**
 * Servicio de Ventas con datos en memoria
 * Simula una API REST con promesas y delays asincronos
 */
@Injectable({
  providedIn: 'root'
})
export class VentasService {
  private readonly DELAY = 500; // Simula latencia de red en milisegundos

  // Datos en memoria - Clientes
  private clientes: Cliente[] = [
    {
      id: 1,
      nombre: 'Juan Pérez García',
      rucDni: '12345678',
      email: 'juan@example.com',
      telefono: '999111222'
    },
    {
      id: 2,
      nombre: 'María López Rodríguez',
      rucDni: '87654321',
      email: 'maria@example.com',
      telefono: '999333444'
    },
    {
      id: 3,
      nombre: 'Carlos Martínez Flores',
      rucDni: '11223344',
      email: 'carlos@example.com',
      telefono: '999555666'
    },
    {
      id: 4,
      nombre: 'Ana Sánchez Gómez',
      rucDni: '55667788',
      email: 'ana@example.com',
      telefono: '999777888'
    }
  ];

  // Datos en memoria - Productos
  private productos: Producto[] = [
    {
      id: 1,
      nombre: 'Laptop Dell XPS 13',
      precio: 999.99,
      stock: 15,
      descripcion: 'Laptop ultraportátil de alta performance',
      categoria: 'Electrónica'
    },
    {
      id: 2,
      nombre: 'Mouse Logitech MX Master',
      precio: 99.99,
      stock: 50,
      descripcion: 'Mouse inalámbrico profesional',
      categoria: 'Accesorios'
    },
    {
      id: 3,
      nombre: 'Teclado Mecánico RGB',
      precio: 149.99,
      stock: 30,
      descripcion: 'Teclado gaming con switches mecánicos',
      categoria: 'Accesorios'
    },
    {
      id: 4,
      nombre: 'Monitor LG 27 UltraWide',
      precio: 399.99,
      stock: 8,
      descripcion: 'Monitor 27" ultrawide 1440p',
      categoria: 'Monitores'
    },
    {
      id: 5,
      nombre: 'Webcam Logitech 4K',
      precio: 129.99,
      stock: 20,
      descripcion: 'Cámara web 4K con micrófono integrado',
      categoria: 'Accesorios'
    },
    {
      id: 6,
      nombre: 'Auriculares Sony WH-1000XM4',
      precio: 349.99,
      stock: 12,
      descripcion: 'Auriculares con cancelación de ruido',
      categoria: 'Audio'
    }
  ];

  // Datos en memoria - Ventas realizadas
  private ventas: Venta[] = [];

  // Contador de IDs para ventas
  private ventaIdCounter = 1;

  constructor() {}

  /**
   * Obtiene la lista de clientes disponibles
   * Simula una petición GET asincrónica
   */
  getClientes(): Promise<Cliente[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([...this.clientes]); // Retorna una copia para evitar mutaciones
      }, this.DELAY);
    });
  }

  /**
   * Obtiene la lista de productos disponibles
   * Simula una petición GET asincrónica
   */
  getProductos(): Promise<Producto[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([...this.productos]); // Retorna una copia con stock actualizado
      }, this.DELAY);
    });
  }

  /**
   * Registra una nueva venta en memoria
   * Simula una petición POST asincrónica
   * Valida el stock y actualiza el inventario
   */
  registrarVenta(venta: Venta): Promise<Venta> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Validar que hay detalles
        if (!venta.detalles || venta.detalles.length === 0) {
          reject(new Error('La venta debe tener al menos un producto'));
          return;
        }

        // Validar stock disponible
        for (const detalle of venta.detalles) {
          const producto = this.productos.find(p => p.id === detalle.productoId);
          if (!producto) {
            reject(new Error(`Producto con ID ${detalle.productoId} no encontrado`));
            return;
          }
          if (producto.stock < detalle.cantidad) {
            reject(new Error(`Stock insuficiente para ${producto.nombre}. Disponible: ${producto.stock}`));
            return;
          }
        }

        // Actualizar stock de productos
        for (const detalle of venta.detalles) {
          const producto = this.productos.find(p => p.id === detalle.productoId);
          if (producto) {
            producto.stock -= detalle.cantidad;
          }
        }

        // Crear venta con ID
        const nuevaVenta: Venta = {
          ...venta,
          id: this.ventaIdCounter++,
          fecha: new Date(),
          estado: 'completada'
        };

        // Guardar venta
        this.ventas.push(nuevaVenta);

        resolve(nuevaVenta);
      }, this.DELAY);
    });
  }

  /**
   * Obtiene la lista de todas las ventas realizadas
   * Simula una petición GET asincrónica
   */
  getVentas(): Promise<Venta[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Ordena las ventas por fecha descendente (más recientes primero)
        const ventasOrdenadas = [...this.ventas].sort((a, b) => {
          return new Date(b.fecha).getTime() - new Date(a.fecha).getTime();
        });
        resolve(ventasOrdenadas);
      }, this.DELAY);
    });
  }

  /**
   * Obtiene una venta específica por ID
   */
  getVentaById(id: number): Promise<Venta | undefined> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const venta = this.ventas.find(v => v.id === id);
        resolve(venta);
      }, this.DELAY);
    });
  }

  /**
   * Obtiene un cliente específico por ID
   */
  getClienteById(id: number): Promise<Cliente | undefined> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const cliente = this.clientes.find(c => c.id === id);
        resolve(cliente);
      }, this.DELAY);
    });
  }

  /**
   * Obtiene un producto específico por ID
   */
  getProductoById(id: number): Promise<Producto | undefined> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const producto = this.productos.find(p => p.id === id);
        resolve(producto ? { ...producto } : undefined); // Retorna copia o undefined
      }, this.DELAY);
    });
  }
}
