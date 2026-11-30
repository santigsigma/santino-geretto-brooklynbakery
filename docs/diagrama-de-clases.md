# Brooklyn Bakery - Diagrama de clases

Se renderiza en GitHub, o pegando el bloque en https://mermaid.live para exportarlo como imagen.

```mermaid
classDiagram
    class Cliente {
        +int id
        +string nombre
        +string apellido
        +string telefono
        +string email
        +string password
        +string rol
        +registrarse()
        +iniciarSesion()
        +realizarPedido()
        +verPedidos()
    }
    class Empleado {
        +int id
        +string nombre
        +string apellido
        +string cargo
        +string telefono
        +prepararPedido()
        +actualizarEstadoPedido()
    }
    class Categoria {
        +int id
        +string nombre
        +string descripcion
        +listarProductos()
    }
    class Producto {
        +int id
        +string nombre
        +string descripcion
        +float precio
        +int stock
        +int idCategoria
        +actualizarStock()
        +estaDisponible()
    }
    class Pedido {
        +int id
        +Date fecha
        +string estado
        +float total
        +int idCliente
        +int idEmpleado
        +agregarProducto()
        +calcularTotal()
        +cancelar()
    }
    class DetallePedido {
        +int id
        +int idPedido
        +int idProducto
        +int cantidad
        +float precioUnitario
        +calcularSubtotal()
    }
    class Pago {
        +int id
        +int idPedido
        +float monto
        +string metodo
        +Date fecha
        +registrar()
    }

    Cliente "1" --> "0..*" Pedido : realiza
    Empleado "1" --> "0..*" Pedido : atiende
    Pedido "1" *-- "1..*" DetallePedido : contiene
    Producto "1" --> "0..*" DetallePedido : se incluye en
    Categoria "1" --> "0..*" Producto : agrupa
    Pedido "1" --> "0..*" Pago : se abona con
```
