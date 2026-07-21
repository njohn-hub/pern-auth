const Home = ({ error, user }) => {
  return (
    <div className="container mt-5">
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <div className="card shadow-lg border-0">
        <div className="card-body text-center p-5">
          {user ? (
            <>
              <h1 className="display-5 fw-bold">
                Welcome, {user.name}! 👋
              </h1>
              <p className="lead text-muted mt-3">
                You have successfully logged in.
              </p>

              <hr />

              <div className="mt-4">
                <h5>Your Profile</h5>
                <p className="mb-1">
                  <strong>Name:</strong> {user.name}
                </p>
                <p>
                  <strong>Email:</strong> {user.email}
                </p>
              </div>
            </>
          ) : (
            <>
              <h1 className="display-5 fw-bold">
                Welcome to the Authentication App
              </h1>

              <p className="lead text-muted mt-3">
                Please log in or create an account to continue.
              </p>

              <div className="d-flex justify-content-center gap-3 mt-4">
                <a href="/login" className="btn btn-primary">
                  Login
                </a>

                <a href="/register" className="btn btn-outline-primary">
                  Register
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;