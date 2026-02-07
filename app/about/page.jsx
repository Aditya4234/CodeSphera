export default function About() {
    return (
        <div className="container mx-auto px-6 py-20">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-4xl lg:text-5xl font-bold mb-8 text-gradient">The Mission Behind CodeSphere</h1>
                <div className="space-y-6 text-zinc-400 text-lg">
                    <p>
                        Founded on the principle that digital tools should be as beautiful as they are functional, CodeSphere is a collective of designers and developers dedicated to excellence.
                    </p>
                    <p>
                        We don't settle for "good enough." Every line of code and every pixel is meticulously crafted to ensure the highest quality for our clients.
                    </p>
                    <div className="grid grid-cols-2 gap-8 py-12">
                        <div>
                            <h3 className="text-white text-3xl font-bold mb-2">50+</h3>
                            <p className="text-sm">Projects Delivered</p>
                        </div>
                        <div>
                            <h3 className="text-white text-3xl font-bold mb-2">12</h3>
                            <p className="text-sm">Expert Creators</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
