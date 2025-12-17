import * as Yup from 'yup';

export const signupSchema = Yup.object().shape({
    fullName: Yup.string()
        .min(3, "Name must be at least 3 characters")
        .max(50, "Name is too long")
        .required("Name is required"),

    email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),

    password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
        .matches(/[0-9]/, "Password must contain at least one number")
        .required("Password is required"),

    confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Please confirm your password"),

    acceptRules: Yup.boolean()
        .oneOf([true], "You must accept the terms"),
});
