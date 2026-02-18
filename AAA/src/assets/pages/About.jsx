const About = () => {
  return (
    <div className="about-page">
      <h1>О нашем проекте</h1>
      <p>
        Это учебное SPA-приложение "Блог", созданное на React. Здесь мы
        практикуем работу с <strong>React Router Dom</strong>, динамическими
        маршрутами и хуками.
      </p>
      <section>
        <h3>Основные функции:</h3>
        <ul>
          <li>Навигация без перезагрузки страницы (Link).</li>
          <li>Динамический просмотр постов по ID.</li>
          <li>Общий макет (Layout) для всех страниц.</li>
          <li>Обработка несуществующих страниц (404).</li>
        </ul>
      </section>
    </div>
  );
};

export default About;
