import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="footer">
      <div class="footer-container">
        <div class="footer-content">
          <div class="footer-section">
            <h3>TechSolutions</h3>
            <p>Soluciones tecnológicas innovadoras para impulsar tu negocio hacia el futuro digital.</p>
            <div class="social-links">
              <a href="#" class="social-link">Facebook</a>
              <a href="#" class="social-link">Twitter</a>
              <a href="#" class="social-link">LinkedIn</a>
              <a href="#" class="social-link">Instagram</a>
            </div>
          </div>

          <div class="footer-section">
            <h4>Servicios</h4>
            <ul class="footer-links">
              <li><a href="#">Desarrollo Web</a></li>
              <li><a href="#">Desarrollo Móvil</a></li>
              <li><a href="#">Cloud Computing</a></li>
              <li><a href="#">Ciberseguridad</a></li>
            </ul>
          </div>

          <div class="footer-section">
            <h4>Empresa</h4>
            <ul class="footer-links">
              <li><a href="#">Acerca de</a></li>
              <li><a href="#">Nuestro Equipo</a></li>
              <li><a href="#">Carreras</a></li>
              <li><a href="#">Contacto</a></li>
            </ul>
          </div>

          <div class="footer-section">
            <h4>Contacto</h4>
            <div class="contact-info">
              <p>📧 info@techsolutions.com</p>
              <p>📞 +1 (555) 123-4567</p>
              <p>📍 123 Tech Street, Digital City</p>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <p>&copy; {{ currentYear }} TechSolutions. Todos los derechos reservados.</p>
          <div class="footer-bottom-links">
            <a href="#">Política de Privacidad</a>
            <a href="#">Términos de Servicio</a>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: #1a1a2e;
      color: #ffffff;
      margin-top: auto;
    }

    .footer-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 3rem 2rem 1rem;
    }

    .footer-content {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
      margin-bottom: 2rem;
    }

    .footer-section h3 {
      color: #00d4aa;
      margin-bottom: 1rem;
      font-size: 1.5rem;
    }

    .footer-section h4 {
      color: #00d4aa;
      margin-bottom: 1rem;
      font-size: 1.2rem;
    }

    .footer-section p {
      line-height: 1.6;
      color: #cccccc;
      margin-bottom: 1rem;
    }

    .social-links {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .social-link {
      color: #ffffff;
      text-decoration: none;
      padding: 0.5rem;
      border: 1px solid #00d4aa;
      border-radius: 5px;
      transition: all 0.3s ease;
      font-size: 0.9rem;
    }

    .social-link:hover {
      background: #00d4aa;
      color: #1a1a2e;
    }

    .footer-links {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .footer-links li {
      margin-bottom: 0.5rem;
    }

    .footer-links a {
      color: #cccccc;
      text-decoration: none;
      transition: color 0.3s ease;
    }

    .footer-links a:hover {
      color: #00d4aa;
    }

    .contact-info p {
      margin-bottom: 0.5rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .footer-bottom {
      border-top: 1px solid #333;
      padding-top: 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .footer-bottom p {
      margin: 0;
      color: #cccccc;
    }

    .footer-bottom-links {
      display: flex;
      gap: 2rem;
    }

    .footer-bottom-links a {
      color: #cccccc;
      text-decoration: none;
      font-size: 0.9rem;
      transition: color 0.3s ease;
    }

    .footer-bottom-links a:hover {
      color: #00d4aa;
    }

    @media (max-width: 768px) {
      .footer-content {
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 1.5rem;
      }

      .footer-bottom {
        flex-direction: column;
        text-align: center;
      }

      .footer-bottom-links {
        gap: 1rem;
      }

      .social-links {
        justify-content: center;
      }
    }

    @media (max-width: 480px) {
      .footer-container {
        padding: 2rem 1rem 1rem;
      }

      .footer-content {
        grid-template-columns: 1fr;
        text-align: center;
      }
    }
  `]
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}