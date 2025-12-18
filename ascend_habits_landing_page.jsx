<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Ascend Habits</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Inter', sans-serif;
      background: linear-gradient(to bottom, #0f0f0f, #000);
      color: #fff;
      line-height: 1.6;
    }
    a { text-decoration: none; color: inherit; }

    .container {
      max-width: 1100px;
      margin: auto;
      padding: 0 24px;
    }

    /* ANIMATIONS */
    .fade-up {
      opacity: 0;
      transform: translateY(20px);
      animation: fadeUp 0.8s ease forwards;
    }
    @keyframes fadeUp {
      to { opacity: 1; transform: translateY(0); }
    }

    /* HERO */
    .hero {
      padding: 140px 0 120px;
      text-align: center;
    }
    .hero h1 {
      font-size: clamp(2.3rem, 5vw, 4rem);
      font-weight: 700;
    }
    .hero h1 span { color: #34d399; display: block; }
    .hero p {
      margin-top: 24px;
      color: #b3b3b3;
      max-width: 600px;
      margin-left: auto;
      margin-right: auto;
    }

    .buttons {
      margin-top: 40px;
      display: flex;
      justify-content: center;
      gap: 16px;
      flex-wrap: wrap;
    }
    .btn {
      padding: 14px 32px;
      border-radius: 16px;
      font-weight: 600;
      border: 1px solid transparent;
      transition: 0.3s;
      cursor: pointer;
    }
    .btn.primary { background: #34d399; color: #000; }
    .btn.primary:hover { background: #2cc08a; }
    .btn.outline { border-color: #333; }
    .btn.outline:hover { background: #1a1a1a; }

    /* FEATURES */
    .features {
      padding-bottom: 120px;
      display: grid;
      gap: 24px;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    }
    .card {
      background: #0f0f0f;
      border: 1px solid #222;
      border-radius: 20px;
      padding: 32px;
      transition: 0.3s;
    }
    .card:hover { transform: translateY(-6px); border-color: #34d399; }
    .card h3 { margin-bottom: 12px; }
    .card p { color: #a1a1a1; }

    /* HOW */
    .how {
      background: rgba(255,255,255,0.03);
      padding: 120px 0;
      text-align: center;
    }
    .how h2 { font-size: 2.5rem; margin-bottom: 60px; }
    .steps {
      display: grid;
      gap: 40px;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    }
    .step span {
      font-size: 2.5rem;
      color: #34d399;
      font-weight: 700;
    }
    .step p { color: #a1a1a1; }

    /* TESTIMONIALS */
    .testimonials { padding: 120px 0; }
    .testimonial-grid {
      display: grid;
      gap: 24px;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    }

    /* FORM */
    .signup {
      background: #0f0f0f;
      border: 1px solid #222;
      border-radius: 24px;
      padding: 40px;
      max-width: 420px;
      margin: 60px auto 0;
    }
    .signup input {
      width: 100%;
      padding: 14px;
      border-radius: 12px;
      border: 1px solid #333;
      background: #000;
      color: #fff;
      margin-bottom: 16px;
    }

    /* CTA */
    .cta {
      padding: 140px 0;
      text-align: center;
    }
    .cta-box {
      background: linear-gradient(to right, rgba(52,211,153,0.2), rgba(52,211,153,0.05));
      border-radius: 32px;
      padding: 64px 32px;
    }

    footer {
      border-top: 1px solid #222;
      padding: 32px;
      text-align: center;
      color: #777;
    }

    @media (max-width: 600px) {
      .hero { padding: 100px 0 80px; }
      .cta { padding: 100px 0; }
    }
  </style>
</head>
<body>

  <section class="hero container fade-up">
    <h1>Construí hábitos que <span>eleven tu vida</span></h1>
    <p>Un sistema simple para crear disciplina, enfoque y constancia a través de acciones diarias.</p>
    <div class="buttons">
      <a href="#signup" class="btn primary">Empezar ahora</a>
      <a href="#how" class="btn outline">Ver cómo funciona</a>
    </div>
  </section>

  <section class="container features fade-up">
    <div class="card">
      <h3>Claridad diaria</h3>
      <p>Sabé exactamente qué hacer cada día sin depender de motivación.</p>
    </div>
    <div class="card">
      <h3>Progreso medible</h3>
      <p>Seguimiento simple que muestra avances reales con el tiempo.</p>
    </div>
    <div class="card">
      <h3>Consistencia real</h3>
      <p>Diseñado para sostener hábitos incluso en días difíciles.</p>
    </div>
  </section>

  <section id="how" class="how fade-up">
    <div class="container">
      <h2>Cómo funciona</h2>
      <div class="steps">
        <div class="step"><span>01</span><h4>Definí</h4><p>Elegí hábitos simples.</p></div>
        <div class="step"><span>02</span><h4>Actuá</h4><p>Ejecutá acciones diarias.</p></div>
        <div class="step"><span>03</span><h4>Repetí</h4><p>Convertí acciones en identidad.</p></div>
      </div>
    </div>
  </section>

  <section class="testimonials container fade-up">
    <h2 style="text-align:center; margin-bottom:40px">Testimonios</h2>
    <div class="testimonial-grid">
      <div class="card"><p>“Por primera vez soy constante.”</p><strong>- Marcos</strong></div>
      <div class="card"><p>“Me ayudó a organizar mis días.”</p><strong>- Lucía</strong></div>
      <div class="card"><p>“Simple, claro y efectivo.”</p><strong>- Tomás</strong></div>
    </div>
  </section>

  <section id="signup" class="container fade-up">
    <div class="signup">
      <h3 style="margin-bottom:20px">Unite gratis</h3>
      <input type="email" placeholder="Tu email" />
      <button class="btn primary" style="width:100%">Comenzar</button>
    </div>
  </section>

  <section class="cta container fade-up">
    <div class="cta-box">
      <h2>Empezá hoy. Cambiá tu futuro.</h2>
      <p>No esperes motivación. Construí un sistema.</p>
      <div class="buttons">
        <a href="#signup" class="btn primary">Crear mi primer hábito</a>
      </div>
    </div>
  </section>

  <footer>© 2025 Ascend Habits · Todos los derechos reservados</footer>

</body>
</html>
