import React from 'react';
import './App.css';

// Importar imágenes
import portadaImg from './assets/portada_auto_iconico.webp';
import sedanImg from './assets/sedan.jpg';
import suvImg from './assets/suv.jpg';
import deportivoImg from './assets/deportivo.jpeg';
import clasicoImg from './assets/clasico.jpg';
import electricoImg from './assets/electrico.png';
import futuristaImg from './assets/futurista.jpg';
import autoAnimado from './assets/auto_animado.gif';

function App() {
  return (
    <div className="revista-container">
      {/* Portada */}
      <div className="portada">
        <div className="portada-content">
          <h1 className="titulo-principal">Mundo Motor</h1>
          <h2 className="subtitulo">La Revista Definitiva para los Amantes de los Autos</h2>
          <h3 style={{fontSize: '1.2rem', marginBottom: '30px'}}>Edición Especial: Explorando el Universo Automotriz</h3>
          
          <div className="sumario">
            <div className="sumario-item">Sedanes: Elegancia y Funcionalidad</div>
            <div className="sumario-item">SUVs: Aventura y Versatilidad</div>
            <div className="sumario-item">Deportivos: Pura Adrenalina</div>
            <div className="sumario-item">Clásicos: Joyas Atemporales</div>
            <div className="sumario-item">Eléctricos: El Futuro en Movimiento</div>
            <div className="sumario-item">Futuristas: Más Allá de la Imaginación</div>
            <div className="sumario-item">Curiosidades del Motor</div>
            <div className="sumario-item">Publicidad Exclusiva</div>
          </div>
        </div>
      </div>

      {/* Índice */}
      <div className="pagina indice">
        <h2 className="titulo-seccion">Índice</h2>
        <h3 style={{fontSize: '1.5rem', marginBottom: '30px', color: '#666'}}>Sumario de Contenidos</h3>
        
        <ul className="indice-lista">
          <li className="indice-item">1. Portada: Mundo Motor - La Revista Definitiva</li>
          <li className="indice-item">2. Sección 1: Sedanes - Elegancia y Funcionalidad en Cuatro Ruedas</li>
          <li className="indice-item">3. Sección 2: SUVs - Aventura y Versatilidad para Cada Camino</li>
          <li className="indice-item">4. Sección 3: Deportivos - Pura Adrenalina y Velocidad Extrema</li>
          <li className="indice-item">5. Sección 4: Clásicos - Joyas Atemporales que Marcaron Época</li>
          <li className="indice-item">6. Sección 5: Eléctricos - El Futuro de la Movilidad ya Está Aquí</li>
          <li className="indice-item">7. Sección 6: Futuristas - Diseños que Desafían la Imaginación</li>
          <li className="indice-item">8. Curiosidades del Motor - Datos Fascinantes del Mundo Automotriz</li>
          <li className="indice-item">9. Publicidad Exclusiva - Las Marcas Líderes Presentan sus Novedades</li>
          <li className="indice-item">10. Contraportada: Próxima Edición y Mensaje Final</li>
        </ul>
      </div>

      {/* Sección Sedanes */}
      <div className="pagina">
        <h2 className="titulo-seccion">Sedanes: Elegancia y Funcionalidad</h2>
        <img src={sedanImg} alt="Sedanes modernos" className="imagen-seccion" />
        
        <div className="contenido-texto">
          <p>Los sedanes han sido durante mucho tiempo la columna vertebral de la industria automotriz, ofreciendo una combinación inigualable de elegancia, comodidad y practicidad. Diseñados para el uso diario, estos vehículos se caracterizan por su carrocería de tres volúmenes (motor, habitáculo y maletero) y cuatro puertas, lo que los convierte en una opción ideal para familias y profesionales por igual.</p>

          <h3>Características Principales</h3>
          <ul>
            <li><strong>Diseño Sofisticado:</strong> Los sedanes suelen presentar líneas fluidas y aerodinámicas, con un enfoque en la estética y la presencia en carretera.</li>
            <li><strong>Confort Superior:</strong> El habitáculo está diseñado para maximizar la comodidad de los pasajeros con asientos espaciosos y materiales de alta calidad.</li>
            <li><strong>Eficiencia y Rendimiento:</strong> Ofrecen una excelente combinación de eficiencia de combustible y rendimiento para el tráfico urbano y viajes por carretera.</li>
            <li><strong>Seguridad Avanzada:</strong> Equipados con múltiples airbags, sistemas de frenado avanzados y tecnologías de asistencia al conductor.</li>
          </ul>

          <p>En los últimos años, el mercado de los sedanes ha experimentado una transformación significativa. La electrificación ha introducido sedanes híbridos y totalmente eléctricos, que combinan la elegancia tradicional con la sostenibilidad y el rendimiento de las nuevas energías.</p>
        </div>
      </div>

      {/* Sección SUVs */}
      <div className="pagina">
        <h2 className="titulo-seccion">SUVs: Aventura y Versatilidad</h2>
        <img src={suvImg} alt="SUVs modernos" className="imagen-seccion" />
        
        <div className="contenido-texto">
          <p>Los SUVs (Sport Utility Vehicles) han conquistado el mercado automotriz global, convirtiéndose en el segmento de mayor crecimiento y preferencia para muchos consumidores. Su popularidad radica en la combinación de la robustez de un todoterreno con la comodidad y el lujo de un automóvil de pasajeros.</p>

          <h3>Características que los Definen</h3>
          <ul>
            <li><strong>Espacio y Comodidad:</strong> Amplio espacio interior, mayor altura de techo y generoso espacio para las piernas.</li>
            <li><strong>Versatilidad:</strong> Capacidad para transitar por diferentes tipos de terreno gracias a su mayor altura libre al suelo.</li>
            <li><strong>Diseño Robusto y Atractivo:</strong> Líneas musculosas, grandes ruedas y una imponente presencia en carretera.</li>
            <li><strong>Tecnología y Seguridad:</strong> Equipados con las últimas innovaciones tecnológicas y sistemas de seguridad avanzados.</li>
          </ul>

          <p>El segmento de los SUVs continúa expandiéndose con la introducción de nuevos subsegmentos, como los SUVs compactos, los coupés SUV y los SUVs de lujo. La electrificación también ha llegado con fuerza, con una creciente oferta de SUVs híbridos y eléctricos.</p>
        </div>
      </div>

      {/* Sección Deportivos */}
      <div className="pagina">
        <h2 className="titulo-seccion">Deportivos: Pura Adrenalina</h2>
        <img src={deportivoImg} alt="Autos deportivos" className="imagen-seccion" />
        
        <div className="contenido-texto">
          <p>Los autos deportivos son la encarnación de la velocidad, la potencia y el diseño aerodinámico. Diseñados para ofrecer una experiencia de conducción emocionante y un rendimiento excepcional, estos vehículos son el sueño de todo entusiasta del motor.</p>

          <h3>Características que Encienden la Pasión</h3>
          <ul>
            <li><strong>Rendimiento Extremo:</strong> Motores con potencias que superan los límites convencionales, aceleraciones vertiginosas y velocidades máximas impresionantes.</li>
            <li><strong>Diseño Aerodinámico y Agresivo:</strong> Cada curva y línea están diseñadas para maximizar la aerodinámica y la carga aerodinámica.</li>
            <li><strong>Manejo Preciso y Conectado:</strong> Dirección directa y precisa que transmite cada sensación de la carretera al conductor.</li>
            <li><strong>Tecnología de Vanguardia:</strong> Sistemas de control avanzados, modos de conducción personalizables y materiales ligeros como la fibra de carbono.</li>
          </ul>

          <p>Dentro del segmento de los deportivos, existen categorías aún más exclusivas: los superdeportivos y los hiperdeportivos. Marcas como Ferrari, Lamborghini, Porsche, McLaren y Bugatti son sinónimo de esta élite automotriz.</p>
        </div>
      </div>

      {/* Sección Clásicos */}
      <div className="pagina">
        <h2 className="titulo-seccion">Clásicos: Joyas Atemporales</h2>
        <img src={clasicoImg} alt="Autos clásicos" className="imagen-seccion" />
        
        <div className="contenido-texto">
          <p>Los autos clásicos son mucho más que simples vehículos antiguos; son cápsulas del tiempo sobre ruedas, testimonios de una era pasada de diseño, ingeniería y cultura automotriz. Cada uno cuenta una historia, evocando una sensación de nostalgia y admiración por la artesanía y el estilo.</p>

          <h3>El Encanto de lo Vintage</h3>
          <ul>
            <li><strong>Diseño Icónico:</strong> Exhiben una libertad de diseño que los hace únicos, desde las curvas opulentas hasta las líneas musculosas de diferentes épocas.</li>
            <li><strong>Experiencia de Conducción Pura:</strong> Conexión directa con la máquina y la carretera, sin las asistencias electrónicas modernas.</li>
            <li><strong>Artesanía y Calidad:</strong> Ensamblados con un nivel de atención al detalle y artesanía que hoy es difícil de encontrar.</li>
            <li><strong>Valor Histórico y de Inversión:</strong> Representan un pedazo de la historia y pueden apreciarse significativamente con el tiempo.</li>
          </ul>

          <p>El mundo de los autos clásicos está respaldado por una comunidad global de entusiastas, coleccionistas y restauradores que se reúnen en eventos como concursos de elegancia y rallys de regularidad.</p>
        </div>
      </div>

      {/* Sección Eléctricos */}
      <div className="pagina">
        <h2 className="titulo-seccion">Eléctricos: El Futuro en Movimiento</h2>
        <img src={electricoImg} alt="Autos eléctricos" className="imagen-seccion" />
        <img src={autoAnimado} alt="Auto eléctrico animado" className="gif-animado" />
        
        <div className="contenido-texto">
          <p>La revolución eléctrica ha llegado al mundo automotriz, y los vehículos eléctricos (VE) están liderando el camino hacia un futuro más sostenible y eficiente. Lejos de ser una moda pasajera, los autos eléctricos representan un cambio fundamental en la forma en que nos movemos.</p>

          <h3>Ventajas de la Movilidad Eléctrica</h3>
          <ul>
            <li><strong>Cero Emisiones:</strong> No emiten gases de escape, contribuyendo a mejorar la calidad del aire y reducir la huella de carbono.</li>
            <li><strong>Rendimiento Instantáneo:</strong> Los motores eléctricos entregan el par motor de forma instantánea, resultando en una aceleración suave y potente.</li>
            <li><strong>Conducción Silenciosa:</strong> La ausencia de un motor de combustión elimina el ruido y las vibraciones.</li>
            <li><strong>Menor Costo de Mantenimiento:</strong> Menos piezas móviles se traduce en menor desgaste y menores costos de mantenimiento.</li>
          </ul>

          <p>A pesar de los desafíos como la autonomía y la infraestructura de carga, la tecnología de baterías está avanzando rápidamente, ofreciendo mayores rangos de autonomía y tiempos de carga más cortos.</p>
        </div>
      </div>

      {/* Sección Futuristas */}
      <div className="pagina">
        <h2 className="titulo-seccion">Futuristas: Más Allá de la Imaginación</h2>
        <img src={futuristaImg} alt="Autos futuristas" className="imagen-seccion" />
        
        <div className="contenido-texto">
          <p>Los autos futuristas son la visión de lo que está por venir, prototipos y conceptos que desafían las convenciones actuales y nos transportan a un mañana donde la tecnología, el diseño y la movilidad se fusionan de maneras inimaginables.</p>

          <h3>Un Vistazo al Mañana</h3>
          <ul>
            <li><strong>Diseño Radical y Aerodinámico:</strong> Formas orgánicas, líneas fluidas y una estética que parece sacada de una película de ciencia ficción.</li>
            <li><strong>Tecnología Autónoma y Conectada:</strong> Vehículos diseñados para operar sin intervención humana, transformando el habitáculo en un espacio de vida o trabajo.</li>
            <li><strong>Propulsión Innovadora:</strong> Exploración de nuevas formas de propulsión como celdas de combustible de hidrógeno o energía solar integrada.</li>
            <li><strong>Interiores Transformables:</strong> Espacios adaptables con asientos reconfigurables, pantallas holográficas e interfaces intuitivas.</li>
          </ul>

          <p>Aunque muchos de estos conceptos parecen lejanos, la tecnología avanza a pasos agigantados. Los autos futuristas son el laboratorio de ideas de la industria, donde se prueban las innovaciones que definirán la movilidad del mañana.</p>
        </div>
      </div>

      {/* Curiosidades */}
      <div className="pagina curiosidades">
        <h2 className="titulo-seccion">Curiosidades del Motor</h2>
        <h3 style={{fontSize: '1.5rem', marginBottom: '30px', color: '#fff'}}>Datos Fascinantes del Mundo Automotriz</h3>
        
        <div className="contenido-texto">
          <div className="curiosidad-item">
            <strong>El primer automóvil:</strong> Karl Benz es ampliamente reconocido por inventar el primer automóvil propulsado por gasolina en 1886, el Benz Patent-Motorwagen. Tenía tres ruedas y alcanzaba una velocidad máxima de 16 km/h.
          </div>
          
          <div className="curiosidad-item">
            <strong>El auto más vendido:</strong> El Toyota Corolla ha vendido más de 50 millones de unidades desde su lanzamiento en 1966, superando al Volkswagen Beetle.
          </div>
          
          <div className="curiosidad-item">
            <strong>El origen del limpiaparabrisas:</strong> Fue inventado por una mujer, Mary Anderson, en 1903. Su invento fue inicialmente ridiculizado, pero hoy es indispensable.
          </div>
          
          <div className="curiosidad-item">
            <strong>El primer semáforo:</strong> El primer semáforo eléctrico fue instalado en Cleveland, Ohio, en 1914. Tenía solo dos colores, rojo y verde.
          </div>
          
          <div className="curiosidad-item">
            <strong>La primera multa por exceso de velocidad:</strong> Se emitió en 1896 a Walter Arnold, quien fue multado con un chelín por ir a 13 km/h en una zona de 3 km/h.
          </div>
        </div>
      </div>

      {/* Publicidad */}
      <div className="pagina publicidad">
        <h2 className="titulo-seccion">Publicidad Exclusiva</h2>
        <h3 style={{fontSize: '1.5rem', marginBottom: '30px', color: '#fff'}}>Las Marcas Líderes Presentan sus Novedades</h3>
        
        <div className="anuncio">
          <h3>Mercedes-Benz Clase S - La Cima del Lujo y la Innovación</h3>
          <p><strong>Experimenta la Perfección.</strong> El nuevo Mercedes-Benz Clase S redefine el lujo automotriz. Con un diseño que fusiona la elegancia atemporal con la tecnología más avanzada, cada viaje se convierte en una experiencia inigualable. <strong>Mercedes-Benz. Lo mejor o nada.</strong></p>
        </div>
        
        <div className="anuncio">
          <h3>Tesla Model 3 - Acelera Hacia el Futuro Eléctrico</h3>
          <p><strong>Movilidad Sostenible, Rendimiento Electrizante.</strong> El Tesla Model 3 no es solo un coche eléctrico, es una declaración. Con una autonomía impresionante y una aceleración instantánea, el Model 3 te invita a ser parte de la revolución verde. <strong>Tesla. Diseñado para el futuro.</strong></p>
        </div>
        
        <div className="anuncio">
          <h3>Ford Bronco - La Aventura te Espera</h3>
          <p><strong>Libera tu Espíritu Aventurero.</strong> El icónico Ford Bronco regresa más robusto y capaz que nunca. Diseñado para conquistar cualquier terreno, el Bronco es tu compañero perfecto para la aventura. <strong>Ford Bronco. Nacido para la aventura.</strong></p>
        </div>
        
        <div className="anuncio">
          <h3>Porsche 911 - La Leyenda Continúa</h3>
          <p><strong>Pura Pasión, Rendimiento Inigualable.</strong> El Porsche 911 es más que un deportivo; es un icono. Con cada generación, el 911 se reinventa sin perder su esencia, ofreciendo una experiencia de conducción que combina la precisión alemana con la emoción pura. <strong>Porsche 911. No hay sustituto.</strong></p>
        </div>
      </div>

      {/* Contraportada */}
      <div className="pagina contraportada">
        <h2 className="titulo-seccion">El Viaje Continúa</h2>
        
        <div className="contenido-texto" style={{color: 'white', textAlign: 'center'}}>
          <p style={{fontSize: '1.2rem', marginBottom: '30px'}}>Esperamos que hayas disfrutado de este recorrido por el fascinante mundo de los automóviles. En "Mundo Motor", nuestra pasión es compartir contigo la emoción, la innovación y la historia que hacen de cada vehículo una obra de arte y tecnología.</p>
          
          <h3 style={{color: '#ffd700', fontSize: '1.8rem', marginBottom: '20px'}}>Próxima Edición: Especial "Tecnología y Conectividad en el Automóvil"</h3>
          
          <p>En nuestra próxima edición, nos adentraremos en el futuro de la conducción, explorando las últimas innovaciones en tecnología y conectividad. Desde sistemas de infoentretenimiento avanzados hasta la inteligencia artificial que está transformando la experiencia al volante.</p>
          
          <p style={{fontSize: '1.3rem', fontWeight: 'bold', margin: '30px 0'}}>¡No te la pierdas!</p>
          
          <div style={{marginTop: '40px'}}>
            <p style={{fontSize: '1.4rem', fontWeight: 'bold', color: '#ffd700'}}>"Mundo Motor" - Tu Pasión por los Autos, Nuestra Inspiración.</p>
            
            <div style={{marginTop: '30px'}}>
              <p><strong>Síguenos en nuestras redes sociales:</strong></p>
              <p>Facebook: @MundoMotorOficial</p>
              <p>Instagram: @MundoMotorRevista</p>
              <p>Twitter: @MundoMotor_Of</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
