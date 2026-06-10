//create login and register service functions here
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Patient from "../model/patientModel.js";
import Doctor from "../model/doctorModel.js";
import Admin from "../model/adminModel.js";

const getUserId = (user) => user._id.toString();

const toSafeUser = (user, role) => {
    const { password, __v, ...safeUser } = user.toObject();
    const userId = getUserId(user);

    return {
        ...safeUser,
        _id: userId,
        id: userId,
        role,
    };
};

const buildAuthResponse = (user, role, message) => {
    const userId = getUserId(user);
    const token = jwt.sign({ id: userId, role }, process.env.JWT_SECRET, { expiresIn: "1h" });
    const response = {
        message,
        token,
        role,
        userId,
        user: toSafeUser(user, role),
    };

    if (role === "doctor") {
        response.doctorId = userId;
    } else if (role === "patient") {
        response.patientId = userId;
    } else if (role === "admin") {
        response.adminId = userId;
    }

    return response;
};

const passwordMatches = async (plainPassword, storedPassword) => {
    if (!storedPassword) {
        return false;
    }

    const isBcryptHash = /^\$2[aby]\$/.test(storedPassword);
    if (isBcryptHash) {
        return bcrypt.compare(plainPassword, storedPassword);
    }

    return plainPassword === storedPassword;
};

const registerPatientService = async (patientData) => {
    try {
        // Check if email already exists
        const existingPatient = await Patient.findOne({ email: patientData.email });
        if (existingPatient) {
            throw new Error("Email already in use");
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(patientData.password, 10);
        patientData.password = hashedPassword;

        // Create and save the patient
        const newPatient = new Patient(patientData);
        await newPatient.save();

        return buildAuthResponse(newPatient, "patient", "Patient registered successfully");
    } catch (error) {
        throw error;
    }
};

const registerDoctorService = async (doctorData) => {
    try {
        // Check if email already exists
        const existingDoctor = await Doctor.findOne({ email: doctorData.email });
        if (existingDoctor) {
            throw new Error("Email already in use");
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(doctorData.password, 10);
        doctorData.password = hashedPassword;

        // Create and save the doctor
        const newDoctor = new Doctor(doctorData);
        await newDoctor.save();

        return buildAuthResponse(newDoctor, "doctor", "Doctor registered successfully");
    } catch (error) {
        throw error;
    }
};

const registerAdminService = async (adminData) => {
    try {
        const existingAdmin = await Admin.findOne({ email: adminData.email });
        if (existingAdmin) {
            throw new Error("Email already in use");
        }

        const hashedPassword = await bcrypt.hash(adminData.password, 10);
        const newAdmin = new Admin({
            name: adminData.name,
            email: adminData.email,
            password: hashedPassword,
            role: "admin",
        });
        await newAdmin.save();

        return buildAuthResponse(newAdmin, "admin", "Admin registered successfully");
    } catch (error) {
        throw error;
    }
};

const loginService = async (email, password, role) => {
    try {
        // Check if user exists in patients
        let user;
        if (role === "patient") {
            user = await Patient.findOne({ email });
        } else if (role === "doctor") {
            user = await Doctor.findOne({ email });
        } else if (role === "admin") {
            user = await Admin.findOne({ email });
        } else {
            throw new Error("Invalid role specified");
        }

        if (!user) {
            throw new Error("User not found");
        }

        // Compare passwords
        const isMatch = await passwordMatches(password, user.password);
        if (!isMatch) {
            throw new Error("Invalid credentials");
        }

        return buildAuthResponse(user, role, "User logged in successfully");
    } catch (error) {
        throw error;
    }
};

const adminLoginService = async (email, password) => {
    try {
        const user = await Admin.findOne({ email });

       

        if (!user) {
            throw new Error("User not found");
        }

        const isMatch = await passwordMatches(password, user.password);
        if (!isMatch) {
            throw new Error("Invalid credentials");
        }

        return buildAuthResponse(user, "admin", "User logged in successfully");
    } catch (error) {
        throw error;
    }
};

export { registerPatientService, registerDoctorService, registerAdminService, loginService, adminLoginService };
