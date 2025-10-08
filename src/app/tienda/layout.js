
export default function TiendaPage() {
  return (
    <div className="p-5">
      <div className="flex gap-6">
        {/* Menú lateral de categorías */}
        <div className="bg-blue-500 text-white p-6 rounded-lg">
          <div className="flex flex-col gap-3">
            <a href="/tienda/electronica">Electrónica</a>
            <a href="/tienda/decoracion">Decoración</a>
            <a href="/tienda/mobiliario">Mobiliario</a>
            <a href="/tienda/libros">Libros</a>
          </div>
        </div>
        <div className="text-4xl">
            TIENDA
        </div>
      </div>
    </div>
  );
}