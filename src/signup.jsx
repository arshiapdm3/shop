import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { signupSchema } from "./schema/sign up";
import "./App.css";

export default function SignupForm() {
    const [submitted, setSubmitted] = useState(false);

    return (
        <div className="min-h-screen flex items-center justify-center py-12 px-4 relative overflow-hidden">
            <div className="bg-shape bg-top-left"></div>
            <div className="bg-shape bg-bottom-right"></div>

            <div className="form-card">
                <h2>Sign Up</h2>

                <Formik
                    initialValues={{
                        fullName: "",
                        email: "",
                        password: "",
                        confirmPassword: "",
                        acceptRules: false,
                    }}
                    validationSchema={signupSchema}
                    onSubmit={(values, { setSubmitting, resetForm }) => {
                        setSubmitting(true);
                        console.log(values);
                        setTimeout(() => {
                            setSubmitted(true);
                            setSubmitting(false);
                            resetForm();
                            setTimeout(() => setSubmitted(false), 3000);
                        }, 700);
                    }}
                >
                    {({ isValid, isSubmitting }) => (
                        <Form className="space-y-4">
                            <div>
                                <label>Full Name</label>
                                <Field name="fullName" type="text" placeholder="Full Name" />
                                <ErrorMessage name="fullName" component="div" className="error-message" />
                            </div>

                            <div>
                                <label>Email</label>
                                <Field name="email" type="email" placeholder="Email" />
                                <ErrorMessage name="email" component="div" className="error-message" />
                            </div>

                            <div>
                                <label>Password</label>
                                <Field name="password" type="password" placeholder="At least 8 characters" />
                                <ErrorMessage name="password" component="div" className="error-message" />
                            </div>

                            <div>
                                <label>Confirm Password</label>
                                <Field name="confirmPassword" type="password" placeholder="Confirm Password" />
                                <ErrorMessage name="confirmPassword" component="div" className="error-message" />
                            </div>

                            <div>
                                <label>
                                    <Field type="checkbox" name="acceptRules" />
                                    Accept Terms
                                </label>
                                <ErrorMessage name="acceptRules" component="div" className="error-message" />
                            </div>

                            <button type="submit" disabled={!isValid || isSubmitting}>
                                Sign Up
                            </button>

                            {submitted && (
                                <div className="success-message">
                                    Registration Successful 🎉
                                </div>
                            )}
                        </Form>
                    )}
                </Formik>
            </div>
        </div>
    );
}
