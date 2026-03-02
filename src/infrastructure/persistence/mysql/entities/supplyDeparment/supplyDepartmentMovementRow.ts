import type { RowDataPacket } from "mysql2";

export interface SupplyDepartmentMovementRow extends RowDataPacket {
    codigo_movimiento: number;
    codigo_articulo: string;
    numero_lote: string;
    rut_pjuridica: number;
    codigo_tipo_movimiento: number;
    cantidad: number;
    tipo_recepcion: number;
    codigo_bodega: number;
    valor_unitario: number;
    fecha_vencimiento: Date | null;
    numero_registro_sanitario: number | null;
    codigo_acta_recepcion: number | null;
    codigo_receta: number | null;
    codigo_activa_despacho: number | null;
    codigo_resolucion: number | null;
    total_unitario: number | null;
    codigo_nota_credito: number | null;
    codigo_devolucion: number | null;
    codigo_donacion: number | null;
    codigo_ajuste_inventario: number | null;
}