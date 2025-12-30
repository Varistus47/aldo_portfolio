import Mycards from "./cards";
import Footer from "./footer";


function Projects() {
    return (
        <>
            <div className="container">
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
                    <div className="col-10 col-md-6 col-lg-4 mt-3">
                        <Mycards header="CRUD Application"
                            text="Developed a fully functional CRUD application using Django, HTML, CSS, and Bootstrap. The project includes a responsive UI, structured form handling, and seamless database operations, providing an efficient interface for managing user data."
                            link="https://github.com/Varistus47/crud_app2"
                            button="Github Link" />
                    </div>

                    <div className="col-10 col-md-6 col-lg-4 mt-3">
                        <Mycards header="Fake Email Detection"
                            text="Developed a machine learning model to classify emails as fake or legitimate using Scikit-Learn, Pandas, NumPy, and Matplotlib. The project includes data preprocessing, feature extraction, model training, performance evaluation, and visualizations.   "
                            link="https://github.com/Varistus47/machine_learning/blob/main/spam_eml.ipynb"
                            button="Github Link" />
                    </div>

                </div>

            </div>
            <Footer/>
        </>
    )
}


export default Projects;