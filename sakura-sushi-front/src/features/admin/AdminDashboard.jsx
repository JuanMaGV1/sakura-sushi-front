import { useState } from 'react';
import { Card, CardBody, Table, TableHeader, TableColumn, TableBody, TableRow, TableCell, Chip, Button } from "@heroui/react";
import { Link as RouterLink } from "react-router-dom";

export default function AdminDashboard() {
  // Datos simulados de pedidos en cocina
  const [pedidos, setPedidos] = useState([
    { id: 1042, mesa: 4, platos: "Sushi Roll x2, Té Verde x1", total: 56000, estado: "EN PREPARACIÓN" },
    { id: 1043, mesa: 1, platos: "Ramen x1", total: 32000, estado: "RECIBIDO" },
    { id: 1044, mesa: 6, platos: "Nigiri x4", total: 72000, estado: "LISTO" },
  ]);

  const cambiarEstado = (id) => {
    setPedidos(pedidos.map(p => p.id === id ? { ...p, estado: "ENTREGADO" } : p));
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Panel de Control - Mesero 🧑‍🍳</h1>
            <p className="text-gray-500">Gestión de pedidos en tiempo real</p>
          </div>
          <Button as={RouterLink} to="/menu" color="danger" variant="flat">Volver al Menú</Button>
        </div>

        <Card className="shadow-sm">
          <CardBody className="p-0">
            <Table aria-label="Pedidos en cocina">
              <TableHeader>
                <TableColumn>PEDIDO #</TableColumn>
                <TableColumn>MESA</TableColumn>
                <TableColumn>DETALLE</TableColumn>
                <TableColumn>TOTAL</TableColumn>
                <TableColumn>ESTADO</TableColumn>
                <TableColumn>ACCIÓN</TableColumn>
              </TableHeader>
              <TableBody>
                {pedidos.map((pedido) => (
                  <TableRow key={pedido.id}>
                    <TableCell className="font-bold">#{pedido.id}</TableCell>
                    <TableCell>Mesa {pedido.mesa}</TableCell>
                    <TableCell className="text-gray-600">{pedido.platos}</TableCell>
                    <TableCell className="font-semibold text-green-600">${pedido.total}</TableCell>
                    <TableCell>
                      <Chip 
                        color={pedido.estado === 'ENTREGADO' ? 'success' : pedido.estado === 'LISTO' ? 'primary' : 'warning'} 
                        variant="flat" size="sm"
                      >
                        {pedido.estado}
                      </Chip>
                    </TableCell>
                    <TableCell>
                      <Button 
                        size="sm" 
                        color="success" 
                        variant="flat" 
                        onClick={() => cambiarEstado(pedido.id)}
                        isDisabled={pedido.estado === 'ENTREGADO'}
                      >
                        Entregar
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}