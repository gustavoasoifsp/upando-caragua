import { useEffect, useRef } from 'react'
import Placeholder from "../../assets/placeholder.png"
import Caragua from "../../assets/caragua.jpg"
import Obra from '../../assets/obra.jpg'
import './Home.css'
import { NavLink } from "react-router"

const AUTOPLAY_MS = 6000
const PAUSE_ON_INTERACTION_MS = 8000

export default function Home() {
    const scrollRef = useRef(null)
    const timerRef = useRef(null)
    const pausedUntilRef = useRef(0)

    useEffect(() => {
        const el = scrollRef.current
        if (!el) return

        const total = el.children.length
        if (total <= 1) return

        function currentIndex() {
            const width = el.clientWidth
            if (!width) return 0
            return Math.round(el.scrollLeft / width)
        }

        function goTo(index) {
            const width = el.clientWidth
            el.scrollTo({ left: width * index, behavior: 'smooth' })
        }

        function next() {
            if (Date.now() < pausedUntilRef.current) return
            const idx = currentIndex()
            goTo((idx + 1) % total)
        }

        function pause() {
            pausedUntilRef.current = Date.now() + PAUSE_ON_INTERACTION_MS
        }

        timerRef.current = setInterval(next, AUTOPLAY_MS)

        el.addEventListener('mouseenter', pause)
        el.addEventListener('touchstart', pause, { passive: true })
        el.addEventListener('wheel', pause, { passive: true })
        el.addEventListener('keydown', pause)

        return () => {
            if (timerRef.current) clearInterval(timerRef.current)
            el.removeEventListener('mouseenter', pause)
            el.removeEventListener('touchstart', pause)
            el.removeEventListener('wheel', pause)
            el.removeEventListener('keydown', pause)
        }
    }, [])

    return (
        <div className="home-area">
            <div className="gradient-overlay" />
            <div className="banner-scroll" ref={scrollRef}>
                <figure className="banner banner-1">
                    <img src={Placeholder} alt="caragua" />
                    <div className="banner-text">
                        <h1>CarÁgua</h1>
                        <p>Acesse nossa página de informações, com dados, explicações e mais sobre o meio ambiente e o saneamento básico:</p>
                        <NavLink to="/educacao/agua">Educação</NavLink>
                    </div>
                </figure>

                <figure className="banner banner-2">
                    <img src={Caragua} alt="santo-antonio" />
                    <div className="banner-text">
                        <h1>CarÁgua</h1>
                        <p>Visite a página de notícias, com acontecimentos atuais sobre Caraguatatuba, sua infraestrutura, meio ambiente, saneamento e etc.</p>
                        <NavLink to="/noticias">Notícias</NavLink>
                    </div>
                </figure>

                <figure className="banner banner-3">
                    <img src={Obra} alt="Obra" />
                    <div className="banner-text">
                        <h1>CarÁgua</h1>
                        <p>Converse em nosso mural, relate acontecimentos da cidade e discuta com outros cidadãos sobre Caraguá:</p>
                        <NavLink to="/mural">Mural</NavLink>
                    </div>
                </figure>
            </div>

            {/* ===== STORYTELLING: SOBRE CARAGUATATUBA ===== */}
            <section className="home-story">
                <header className="home-story-header">
                    <h2>Caraguatatuba e o saneamento</h2>
                </header>

                {/* Bloco 1 — A cidade */}
                <div className="home-story-row">
                    <figure className="home-story-photo">
                        <img src={Caragua} alt="Vista de Caraguatatuba" />
                    </figure>
                    <div className="home-story-text">
                        <span className="home-story-number">01</span>
                        <h3>Uma cidade entre a serra e o mar</h3>
                        <p>
                            Caraguatatuba fica no Litoral Norte de São Paulo, a cerca de 182 km da capital.
                            Com praias, rios, cachoeiras e Mata Atlântica, a cidade tem no turismo uma das suas
                            principais atividades econômicas.
                        </p>
                        <p>
                            São cerca de <strong>143 mil habitantes</strong> residentes — número que cresce muito
                            em feriados e na alta temporada.
                        </p>
                    </div>
                </div>

                {/* Bloco 2 — Sabesp */}
                <div className="home-story-row home-story-row-reverse">
                    <figure className="home-story-photo">
                        <img src={Obra} alt="Obras de saneamento" />
                    </figure>
                    <div className="home-story-text">
                        <span className="home-story-number">02</span>
                        <h3>Quem cuida da água e do esgoto</h3>
                        <p>
                            O abastecimento de água e a coleta de esgoto em Caraguatatuba são operados pela
                            <strong> Sabesp</strong> (Companhia de Saneamento Básico do Estado de São Paulo),
                            sob regulação da Arsesp.
                        </p>
                        <p>
                            Hoje, cerca de <strong>80% da população</strong> tem coleta de esgoto por rede.
                            O restante ainda depende de fossas rudimentares ou, em alguns casos, descarta
                            esgoto diretamente em rios.
                        </p>
                    </div>
                </div>

                {/* Bloco 3 — Sazonalidade */}
                <div className="home-story-row">
                    <figure className="home-story-photo">
                        <img src={Placeholder} alt="Praia movimentada no verão" />
                    </figure>
                    <div className="home-story-text">
                        <span className="home-story-number">03</span>
                        <h3>O desafio do verão</h3>
                        <p>
                            No verão e nos feriados prolongados, a população flutuante de Caraguatatuba
                            <strong> praticamente dobra</strong>. O consumo de água na alta temporada é cerca de
                            <strong> 40% maior</strong> que na baixa temporada.
                        </p>
                        <p>
                            Isso pressiona a rede de abastecimento, a coleta de esgoto e o sistema de drenagem —
                            justamente quando as chuvas de verão são mais intensas.
                        </p>
                    </div>
                </div>

                {/* Bloco 4 — Investimentos */}
                <div className="home-story-row home-story-row-reverse">
                    <figure className="home-story-photo">
                        <img src={Obra} alt="Obras de saneamento em Caraguatatuba" />
                    </figure>
                    <div className="home-story-text">
                        <span className="home-story-number">04</span>
                        <h3>Investimentos em andamento</h3>
                        <p>
                            A Sabesp prevê <strong>R$ 929,8 milhões</strong> em investimentos em Caraguatatuba
                            até 2029, incluindo ampliação de redes de água e esgoto e novas estações de tratamento.
                        </p>
                        <p>
                            O objetivo é universalizar o atendimento e reduzir a poluição dos rios e praias.
                        </p>
                    </div>
                </div>

                {/* Bloco 5 — Rio Lagoa (destaque) */}
                <div className="home-story-highlight">
                    <span className="home-story-number home-story-number-highlight">05</span>
                    <h3>Um alerta: o Rio Lagoa</h3>
                    <p>
                        O Rio Lagoa, que atravessa áreas densamente urbanizadas de Caraguatatuba, apresenta
                        qualidade ruim (IQA 25 em 2024) e estado supereutrófico. A recuperação depende da ampliação
                        da coleta e do tratamento de esgoto, além da eliminação de ligações clandestinas.
                    </p>
                </div>
            </section>
        </div>
    )
}