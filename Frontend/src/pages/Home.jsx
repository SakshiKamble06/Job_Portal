function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container text-center">

          <h1>
            Find Your <span>Dream Job</span>
          </h1>

          <p>
            Discover thousands of job opportunities
            and build your successful career.
          </p>

          <div className="search-box mx-auto">

            <input
              type="text"
              className="form-control"
              placeholder="Job title or keyword"
            />

            <input
              type="text"
              className="form-control"
              placeholder="Location"
            />

            <button className="btn btn-primary">
              Search Jobs
            </button>

          </div>

        </div>
      </section>

      {/* Categories Section */}
      <section className="container py-5" id="categories">

        <h2 className="text-center mb-4">
          Popular Categories
        </h2>

        <div className="row g-4">

          {[
            "Web Development",
            "Software Development",
            "Data Analyst",
            "UI/UX Designer",
            "Digital Marketing",
            "Testing"
          ].map((category, index) => (

            <div className="col-md-4" key={index}>
              <div className="category-card text-center">
                <h5>{category}</h5>
                <p>Explore job opportunities</p>
              </div>
            </div>

          ))}

        </div>
      </section>

      {/* Featured Jobs */}
      <section className="container py-5" id="jobs">

        <h2 className="text-center mb-4">
          Featured Jobs
        </h2>

        <div className="row g-4">

          {[
            {
              title: "MERN Stack Developer",
              company: "ABC Technologies",
              location: "Pune",
              salary: "₹15,000 - ₹25,000"
            },
            {
              title: "Frontend Developer",
              company: "XYZ Solutions",
              location: "Mumbai",
              salary: "₹20,000 - ₹30,000"
            },
            {
              title: "Backend Developer",
              company: "Tech Company",
              location: "Bangalore",
              salary: "₹25,000 - ₹35,000"
            }
          ].map((job, index) => (

            <div className="col-md-4" key={index}>

              <div className="job-card">

                <h5>{job.title}</h5>

                <p>{job.company}</p>

                <p>📍 {job.location}</p>

                <p>💰 {job.salary}</p>

                <button className="btn btn-outline-primary w-100"
                 onClick={() => navigate(`/jobs/${job.id}`)}>
                  View Details
                </button>

              </div>

            </div>

          ))}

        </div>
      </section>

    </>
  );
}

export default Home;