

function Footer() {
    return (
        <>
            <footer className="bg-dark text-white py-4 mt-5">
                <div className="container">
                    <div className="row text-center text-md-start">

                        {/* Left Section */}
                        <div className="col-12 col-md-4 mb-3">
                            <h5>Contact Me</h5>
                            <p className="mb-1">📞 Phone: +91 9940840511</p>
                            <p className="mb-1">📧 Email: varistus68@gmail.com</p>
                            <p className="mb-1">📍 Location: India,Chennai</p>
                        </div>

                        {/* Middle Section */}
                        <div className="col-12 col-md-4 mb-3">
                            <h5>Social Links</h5>
                            <p className="mb-1">
                                <a href="https://github.com/Varistus47/" target="_blank" rel="noreferrer" className="text-white text-decoration-none">
                                    GitHub
                                </a>
                            </p>
                            <p className="mb-1">
                                <a href="https://linkedin.com/in/varistus-aldo-b6408a245" target="_blank" rel="noreferrer" className="text-white text-decoration-none">
                                    LinkedIn
                                </a>
                            </p>
                            <p className="mb-1">
                                <a href="https://leetcode.com/u/varistus_aldo/" target="_blank" rel="noreferrer" className="text-white text-decoration-none">
                                    Leetcode
                                </a>
                            </p>
                        </div>

                        {/* Right Section */}
                        <div className="col-12 col-md-4 mb-3">
                            <h5>Get in Touch</h5>
                            <p>If you want to collaborate or hire me, feel free to message me anytime!</p>
                        </div>

                    </div>

                    <div className="text-center mt-3">
                        <p className="mb-0">© {new Date().getFullYear()} Varistus Aldo. All Rights Reserved.</p>
                    </div>
                </div>
            </footer>


        </>
    )
}


export default Footer;