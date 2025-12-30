import { useEffect, useRef } from "react";
import Typed from "typed.js";
import "../csss/home.css"
import me1 from "../src/assets/me1.jfif";
import html_svg from "../src/assets/html_svg.svg";
import css_svg from "../src/assets/css_svg.svg";
import js_svg from "../src/assets/js_svg.svg";
import pythonn from "../src/assets/pythonn.svg";
import django_svg from "../src/assets/django_svg.svg";
import sql_svg from "../src/assets/sql_svg.svg";
import react_svg from "../src/assets/react_svg.svg";
import bgg1 from "../src/assets/bgg1.jpg";
import Mycards from "./cards";
import { Link } from "react-router-dom";
import Footer from "./footer";

function Home() {
    const typedRef = useRef(null);

    useEffect(() => {
        const typed = new Typed(typedRef.current, {
            strings: ["Software Developer", "Web Developer", "Python Programmer",],
            typeSpeed: 80,
            backSpeed: 50,
            loop: true,
        });

        return () => {
            typed.destroy();
        };
    }, []);
    return (
        <>
            <div className="header">
                <h2>
                    I am a <span ref={typedRef}></span>
                </h2>
            </div>

            <div className="container">
                <div className="about mt-5">
                    <div className="row align-items-center justify-content-center text-center text-md-start">

                        {/* IMAGE */}
                        <div className="col-12 col-md-4 col-lg-3">
                            <img
                                src={me1}
                                alt="me"
                                className="img-fluid rounded shadow"
                            />
                        </div>
                        
                        {/* TEXT SECTION */}
                        <div className="col-12 col-md-6 col-lg-4 mt-4 mt-md-0">
                            <h3 className="fw-bold">About Me</h3>
                            <p className="text-muted">
                                My name is Varistus Aldo, I am an Enthusiastic Software Developer skilled in Python, Django, and Data Science with a strong
                                foundation in building scalable web applications and data-driven solutions. Adept at problemsolving, backend development, and machine learning techniques. Committed to delivering
                                efficient, user-focused solutions through clean code, collaboration, and continuous learning
                            </p>
                        </div>

                    </div>
                </div>

                <div className="skills mt-5">
                    <h3 className="text-center m-5">Technical Skils</h3>
                    <div className="row align-items-center justify-content-center text-center">
                        <div className="col-8 col-md-4 col-lg-2 m-2">
                            <button className="btn btn-primary btn-lg">Python <img src={pythonn} className="skil_icons" alt="" /></button>
                        </div>
                        <div className="col-8 col-md-4 col-lg-2 m-2">
                            <button className="btn btn-primary btn-lg">JavaScript <img src={js_svg} className="skil_icons" alt="" /></button>
                        </div>
                        <div className="col-8 col-md-4 col-lg-2 m-2">
                            <button className="btn btn-primary btn-lg">HTML <img src={html_svg} className="skil_icons" alt="" /></button>
                        </div>
                        <div className="col-8 col-md-4 col-lg-2 m-2">
                            <button className="btn btn-primary btn-lg">CSS <img src={css_svg} className="skil_icons" alt="" /></button>
                        </div>
                        <div className="col-8 col-md-4 col-lg-2 m-2">
                            <button className="btn btn-primary btn-lg">Django <img src={django_svg} className="skil_icons" alt="" /></button>
                        </div>
                        <div className="col-8 col-md-4 col-lg-2 m-2">
                            <button className="btn btn-primary btn-lg">React JS<img src={react_svg} className="skil_icons" alt="" /></button>
                        </div>
                        <div className="col-8 col-md-4 col-lg-2 m-2">
                            <button className="btn btn-primary btn-lg">SQL <img src={sql_svg} className="skil_icons" alt="" /></button>
                        </div>
                    </div>

                </div>

                <div className="projects">
                    <h3 className="text-center m-5">Projects</h3>
                    <div className="row justify-content-center">
                        <div className="col-10 col-md-6 col-lg-4 mt-3">
                            <Mycards header="Music Web Application"
                                text="A dynamic music streaming web app built using Python Django, HTML, CSS, and Bootstrap, featuring an intuitive UI and smooth audio playback."
                                link="https://github.com/Varistus47/music_webapplication"
                                button="Github Link" />
                        </div>

                        <div className="col-10 col-md-6 col-lg-4 mt-3">
                            <Mycards header="Movie Streaming Application"
                                text="A responsive movie streaming platform built using HTML, CSS, Bootstrap, and Django with SQLite3, providing smooth content browsing, user-friendly navigation, and efficient backend data management."
                                link="https://github.com/Varistus47/movie_streaming"
                                button="Github Link" />
                        </div>

                        <div className="col-10 col-md-6 col-lg-4 mt-3">
                            <Mycards header="Movie Searching Application"
                                text="Developed a responsive and user-friendly movie search interface using React JS with real-time results and API-based movie data."
                                link="https://github.com/Varistus47/movies_site/tree/main/src   "
                                button="Github Link" />
                        </div>
                    </div>
                    <div className="row justify-content-center p-5">
                        <button className="btn btn-warning">
                            <Link to="/projects" className="nav-link active">Full Projects</Link>
                        </button>

                    </div>
                </div>
            </div>

            <Footer />


        </>
    )
}


export default Home;