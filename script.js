class Proyecto {
    constructor(id, nombre, tecnologias, descripcion, colaboradores, repositorio) {
        this.id = id;
        this.nombre = nombre;
        this.tecnologias = tecnologias || [];
        this.descripcion = descripcion;
        this.colaboradores = colaboradores || [];
        this.repositorio = repositorio;
    }
}

class SuperProyecto {
    constructor(fechaImplementacion, linkDespliegue, contactoCliente, esquemas) {
        this.fechaImplementacion = fechaImplementacion;
        this.linkDespliegue = linkDespliegue;
        this.contactoCliente = contactoCliente;
        this.esquemas = esquemas || [];
    }
}

class PortafolioService {
    constructor() {
        this.proyectos = [];
    }

    getProyectos() {
        return this.proyectos;
    }

    guardarProyecto(proyecto) {
        this.proyectos.push(proyecto);
        console.log(`Proyecto "${proyecto.nombre}" agregado correctamente.`);
    }

    eliminarProyecto(id) {
        const index = this.proyectos.findIndex(p => p.id === id);
        if (index !== -1) {
            const eliminado = this.proyectos.splice(index, 1)[0];
            console.log(`Proyecto "${eliminado.nombre}" eliminado correctamente.`);
        } else {
            console.log(`No se encontró un proyecto con el id ${id}.`);
        }
    }

    actualizarProyecto(id, nuevoProyecto) {
        const index = this.proyectos.findIndex(p => p.id === id);
        if (index !== -1) {
            this.proyectos[index] = nuevoProyecto;
            console.log(`Proyecto con id ${id} actualizado completamente.`);
        } else {
            console.log(`No se encontró un proyecto con el id ${id}.`);
        }
    }
    superActualizarProyecto(id, superProyecto) {
        const index = this.proyectos.findIndex(p => p.id === id);
        if (index !== -1) {
            this.proyectos[index] = { ...this.proyectos[index], ...superProyecto };
            console.log(`Proyecto con id ${id} superactualizado usando spread.`);
        } else {
            console.log(`No se encontró un proyecto con el id ${id}.`);
        }
    }
}

const portafolio = new PortafolioService();

const p1 = new Proyecto(1, 'Página Web Personal', ['HTML', 'CSS', 'JS'], 'Mi sitio web personal.', ['Sergio', 'Ana'], 'https://github.com/jesus/personal-site');
const p2 = new Proyecto(2, 'Tienda Online', ['React', 'Node.js', 'MongoDB'], 'E-commerce completo.', ['Carlos', 'Lucía'], 'https://github.com/jesus/tienda-online');

portafolio.guardarProyecto(p1);
portafolio.guardarProyecto(p2);

console.log('Lista de proyectos inicial:', portafolio.getProyectos());

portafolio.eliminarProyecto(2);

const p1Actualizado = new Proyecto(1, 'Portfolio Moderno', ['HTML', 'CSS', 'JS', 'Bootstrap'], 'Versión actual del portfolio.', ['Sergio'], 'https://github.com/jesus/portfolio-v2');
portafolio.actualizarProyecto(1, p1Actualizado);

const superP = new SuperProyecto('2025-11-03', 'https://miportafolio.com', 'correo_random_0.0@gmail.com', ['Esquema1.png', 'Esquema2.png']);
portafolio.superActualizarProyecto(1, superP);

console.log('Lista final de proyectos:', portafolio.getProyectos());