export type ContactProps = {
  title: string
  text: string
  items: { label: string; value: string; href: string }[]
}

/** The page's last section, where the navbar's contact button lands. The words live in data/portfolio.ts */
export const Contact = ({ title, text, items }: ContactProps) => (
  <section id='contact' className='ct' aria-labelledby='ct-title'>
    <div className='ct-inner'>
      <header>
        <h2 id='ct-title' className='ct-title'>
          {title}
        </h2>
        <p className='ct-text'>{text}</p>
      </header>
      <ul className='ct-list'>
        {items.map(item => (
          <li key={item.label}>
            <a
              href={item.href}
              className='ct-row'
              {...(item.href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
            >
              <span className='ct-label'>{item.label}</span>
              <span className='ct-value'>{item.value}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
)
