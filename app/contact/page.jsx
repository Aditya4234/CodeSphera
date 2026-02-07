import ContactForm from "../../components/ContactForm";

export default function Contact() {
    return (
        <div className="container mx-auto px-6 py-20">
            <div className="text-center mb-16">
                <h1 className="text-4xl lg:text-6xl font-bold mb-6">Let's Build <span className="text-gradient">Something Iconic</span></h1>
                <p className="text-zinc-400 max-w-xl mx-auto text-lg">
                    Ready to take your project to the next level? Fill out the form below and we'll be in touch within 24 hours.
                </p>
            </div>
            <ContactForm />
        </div>
    );
}
