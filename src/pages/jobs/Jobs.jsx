import "./Jobs.css";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
function Jobs() {
  return (
    <div className="jobs-background">
      <Header/>
      <main>
        <section className="heroo">
          <div>
              <h2>Servicios en Gran Canaria</h2>
              <h4>¿Que nos diferencia?</h4>
              <p>La rapidez es clave en nuestro servicio. Gracias a nuestro equipo especializado y a nuestro camión cuba equipado para desatascos, llegamos rápidamente a la ubicación del cliente. Infórmanos del problema por teléfono al 603 798 802 y nos comprometemos a ofrecer una solución definitiva en el momento.</p>
          </div>
          <div>
            <h2>Servicio de fontaneros profesional</h2>
            <p>Nuestro equipo de fontaneros está capacitado para reparar todo tipo de averías al instante. Desde una fuga de agua hasta una obstrucción en el sistema de tuberías, nuestros técnicos cuentan con las herramientas y el conocimiento necesario para identificar y resolver el problema. No importa cuán complicado sea el trabajo, en Desatascos Benito nos aseguramos de dejar tu instalación de tu hogar o negocio funcionando como el primer día</p>
          </div>
          <div>
            <h2>Cerrajeros para Apertura de Puertas y Reparación de Cerraduras</h2>
            <p>Ofrecemos soluciones de cerrajería para aquellos momentos en que te encuentras con una puerta que no puedes abrir o una cerradura dañada. Te ayudamos con la apertura de puertas, el montaje, la reparación o el cambio de bombín. También realizamos reparaciones de cierres metálicos y otros sistemas de seguridad. </p>
          </div>
          <div>
            <h2>Desatascos Especializados en Fregaderos, Baños y Desagües</h2>
            <p>Nos especializamos en desatascos de cualquier sistema de tuberías. Además, contamos con un servicio de localización de arquetas y cámaras de inspección, lo que nos permite identificar con precisión la ubicación del problema. Ya sea que necesites limpiar una arqueta o realizar una inspección completa, contamos con la tecnología necesaria para hacerlo de forma rápida y segura</p>
          </div>
        </section>
        <section className="red-box">
          <div class="text-fonta">
            <h3>¿Necesitas un fontanero?</h3>
            <p>Nosotros te ayudamos</p>
          </div>
          <a href="tel:911234567"><button>911 234 567</button></a>
        </section>
        <section className="funcion">
          <h1>¿Cómo funciona nuestro servicio?</h1>
          <div className="funcion-buttons">
            <a href="tel:911234567"><button>
              <h3>Contacto inmediato</h3>
              <p>Esto es un texto de prueba, aunque lo tengo que alragar para poder probar como se vería el botón en vertical y así aprender</p>
            </button></a>
            <a href="tel:911234567"><button>
              <h3>Contacto inmediato</h3>
              <p>Esto es un texto de prueba, aunque lo tengo que alragar para poder probar como se vería el botón en vertical y así aprender</p>
            </button></a>
            <a href="tel:911234567"><button>
              <h3>Contacto inmediato</h3>
              <p>Esto es un texto de prueba, aunque lo tengo que alragar para poder probar como se vería el botón en vertical y así aprender</p>
            </button></a>
            <a href="tel:911234567"><button>
              <h3>Contacto inmediato</h3>
              <p>Esto es un texto de prueba, aunque lo tengo que alragar para poder probar como se vería el botón en vertical y así aprender</p>
            </button></a>
          </div>
        </section>
        </main>
      <Footer/>
    </div>

  );
}

export default Jobs;    