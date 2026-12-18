import Region from "./Region";

const regiones = [
    { id: 1, nombre: "Ruta de las Flores", descripcion: "Pueblos coloniales, clima de montaña, cascadas, murales y café de altura" },
    { id: 2, nombre: "Santa Ana y Lago de Coatepeque", descripcion: "Imponentes volcanes, miradores panorámicos y un lago de aguas turquesa" },
    { id: 3, nombre: "Costa del Bálsamo", descripcion: "Playas de arena volcánica, olas ideales para el surf y atardeceres frente al mar" },
    { id: 4, nombre: "Suchitoto y el norte", descripcion: "Calles empedradas, arte, talleres de añil y formaciones naturales únicas" },
    { id: 5, nombre: "Ruta de Paz", descripcion: "Historia, pueblos de montaña, ríos cristalinos y senderismo entre pinos" },
    { id: 6, nombre: "San Salvador y alrededores", descripcion: "Arquitectura histórica en la capital, cultura y parques volcánicos cercanos" },
    { id: 7, nombre: "Oriente y Golfo de Fonseca", descripcion: "Amplias playas de aguas cálidas, islas tranquilas y gastronomía costera" }
];
function Regiones({ onElegirRegion }) {
    return (
        <section className="seccion">
            <h2>Descubre por region</h2>
            <p className="seccion-intro">El pais tiene 7 regiones turisticas, escoge una y encuentra la aventura que buscas</p>
            <ul className="regiones">
                {regiones.map((region) => (
                    <Region 
                    key={region.id} 
                    nombre={region.nombre} 
                    descripcion={region.descripcion} 
                    onEligir={onElegirRegion} />
                ))}
            </ul>
        </section>
    );
}
export default Regiones;