import { useState } from 'react';
import './App.css';
import { FaInstagram, FaTelegramPlane, FaVk } from 'react-icons/fa';

const skills = [
  'React',
  'JavaScript',
  'HTML',
  'CSS',
  'С#',
  'SQL'
];

const projects = [
  {
    id: 1,
    title: 'Личный сайт-портфолио',
    description: 'Одностраничное приложение с информацией обо мне, навыками, проектами и формой обратной связи.',
    stack: 'React, Vite, CSS',
    status: 'Готово'
  },
  {
    id: 2,
    title: 'Учебный лендинг',
    description: 'Адаптивная страница с блоками преимуществ, карточками и контактной секцией.',
    stack: 'HTML, CSS, JavaScript',
    status: 'Идея'
  },
  {
    id:3,
    title: 'Дипломная работа',
    description: 'Дипломная работа на тему: программная оболочка для гостиничного комплекса',
    stack: 'C#, SQL, MS Windows.Forms',
    status: 'Готово'
  }
  
];

function Header({ name, role }) {
  return (
    <header className="hero">
      <div>
        <p className="eyebrow">React-портфолио</p>
        <h1>{name}</h1>
        <p className="heroText">{role}</p>
      </div>
      <a className="heroButton" href="#contacts">Связаться</a>
    </header>
  );
}

function About() {
  return (
    <section className="section">
      <h2>Обо мне</h2>
      <p>
        Меня зовут Семён Валов. Я изучаю frontend-разработку и хочу научиться
        создавать понятные интерфейсы на React. Ключевые навыки :
Языки и платформы: C# (.NET Framework/.NET Core), T-SQL.

Базы данных: MS SQL Server, PostgreSQL (администрирование, написание сложных запросов, хранимых процедур, оптимизация).

Инструменты и технологии: Visual Studio, Windows Forms, Git, работа с Legacy-кодом, интеграция приложений..
      </p>
    </section>
  );
}

function SkillsList({ items }) {
  return (
    <section className="section">
      <h2>Навыки</h2>
      <div className="skills">
        {items.map((skill) => (
          <span className="skill" key={skill}>{skill}</span>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  const isReady = project.status === 'Готово';

  return (
    <article className="projectCard">
      <div className="projectHeader">
        <h3>{project.title}</h3>
        <span className={isReady ? 'badge badgeReady' : 'badge'}>
          {project.status}
        </span>
      </div>
      <p>{project.description}</p>
      <p className="stack">Стек: {project.stack}</p>
    </article>
  );
}

function ProjectsSection({ items }) {
  return (
    <section className="section">
      <h2>Проекты</h2>
      <div className="projectsGrid">
        {items.map((project) => (
          <ProjectCard project={project} key={project.id} />
        ))}
      </div>
    </section>
  );
}

function ContactForm() {
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    if (message.trim().length === 0) {
      return;
    }
    setSent(true);
  }

  return (
    <section className="section" id="contacts">
      <h2>Контакты</h2>
      <form className="contactForm" onSubmit={handleSubmit}>
        <label htmlFor="message">Сообщение</label>
        <textarea
          id="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Напишите короткое сообщение"
          rows="4"
        />
        <button type="submit">Отправить</button>
      </form>

      {sent && (
        <p className="successMessage">
          Сообщение сохранено в состоянии компонента.
        </p>
      )}
    </section>
  );
}

function Contact_with_ME(){
  return(
    <section className='section'>
      <h2>Мои соц.сети</h2>
      <div className='icons'>
        <div className='card'>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="card_link card-instagram">
            <FaInstagram className='icons-inst' />
          <p className='p_social'>Подписывайтесь на мой instagram!</p>
        </a>
      </div>
        <div className="card">
        <a href="https://web.telegram.org/" target="_blank" rel="noreferrer" className="card_link card-telegram">
        <FaTelegramPlane className='icons-tg' />
        <p className='p_social'>Связаться в Telegram</p>
        </a>
        </div>
        <div className="card">
        <a href="https://vk.com/valooov" target="_blank" rel="noreferrer" className="card_link card-vk">
        <FaVk className='icons-vk' />
        <p className='p_social'>Моя страница ВКонтакте</p>
        </a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <main className="page">
      <Header name="Семён Валов" role="frontend-разработчик" />
      <About />
      <SkillsList items={skills} />
      <ProjectsSection items={projects} />
      <ContactForm />
      <Contact_with_ME />
    </main>
  );
}
