import { useContext, useState } from "react";
import { Button } from "react-bootstrap";
import UserContext from "../context/UserContext";
import ChangePasswordModal from "../components/ChangePasswordModal";

function Profile() {
  const { user } = useContext(UserContext);
  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-7">
          <div className="shadow border-0 rounded-4 bg-white p-5">
            <h1 className="mb-4 fw-bold text-center">Profile Overview</h1>
            <div className="mb-3">
              <label className="form-label fw-semibold">Full Name</label>
              <Button variant="light" className="w-100 text-start" disabled>
                {user.firstName} {user.lastName}
              </Button>
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Email Address</label>
              <Button variant="light" className="w-100 text-start" disabled>
                {user.email}
              </Button>
            </div>
            <div className="mb-4">
              <label className="form-label fw-semibold">Mobile Number</label>
              <Button variant="light" className="w-100 text-start" disabled>
                {user.mobileNo}
              </Button>
            </div>
            <div className="d-flex justify-content-end">
              <Button
                onClick={() => setShowChangePasswordModal(true)}
                variant="warning"
                size="md"
              >
                Change password
              </Button>
            </div>
          </div>
        </div>
      </div>

      <ChangePasswordModal
        show={showChangePasswordModal}
        handleClose={() => setShowChangePasswordModal(false)}
      ></ChangePasswordModal>
    </div>
  );
}

export default Profile;
