import React from "react";

const AboutPage = () => {
  return (
    <div className="bg-background text-on-background">
      {/* Page Header/Hero */}
      <section className="py-16 md:py-24 bg-surface-variant text-center rounded-3xl">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-on-surface-variant mb-4">
            About Papaz
          </h1>
          <p className="text-lg md:text-xl text-on-surface-variant/80 max-w-3xl mx-auto">
            Discover the passion, craftsmanship, and story behind our
            handcrafted bags and wooden treasures.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 md:py-16 space-y-16 md:space-y-24">
        {/* Our Story Section */}
        <section className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl font-semibold text-on-background mb-6">
              Our Story
            </h2>
            <div className="space-y-4 text-on-surface-variant leading-relaxed">
              <p>
                [Placeholder: Start with the founding of the business. What was
                the inspiration? What problem was your dad trying to solve, or
                what passion was he pursuing? e.g., "Founded in [Year] by [Your
                Dad's Name], our journey began from a simple love for natural
                materials and timeless design..."]
              </p>
              <p>
                [Placeholder: Elaborate on the early days, challenges, or key
                milestones. e.g., "Working from a small workshop, the focus was
                always on quality and attention to detail, creating pieces that
                weren't just products, but stories in themselves..."]
              </p>
              <p>
                [Placeholder: Connect the past to the present. e.g., "Today,
                that same dedication continues as we bring our handcrafted
                collection to you, sharing a piece of our heritage and
                passion..."]
              </p>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <img
              src="https://picsum.photos/seed/our_story_image_page/800/600"
              alt="Our Story - e.g., Early workshop or inspirational image"
              className="rounded-2xl shadow-xl w-full h-auto object-cover aspect-[4/3] border border-outline/10"
            />
          </div>
        </section>

        {/* Our Craftsmanship / Philosophy Section */}
        <section className="bg-surface p-8 md:p-12 rounded-3xl shadow-lg border border-outline/20">
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-3xl font-semibold text-on-surface mb-3">
              The Art of Craftsmanship
            </h2>
            <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
              [Placeholder: e.g., "We believe in the beauty of handcrafted
              goods, where every detail matters and every piece tells a story of
              dedication and skill."]
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
            <div>
              <img
                src="https://picsum.photos/seed/craft_image_materials/600/400"
                alt="Craftsmanship - Quality Materials"
                className="rounded-2xl shadow-lg w-full h-auto object-cover aspect-video mb-4 border border-outline/10"
              />
              <h3 className="text-2xl font-medium text-on-surface mb-2">
                Quality Materials
              </h3>
              <p className="text-on-surface-variant/80 leading-relaxed">
                [Placeholder: Describe the types of wood, leather, fabrics,
                hardware used. Emphasize quality, sustainability if applicable.
                e.g., "We meticulously select only the finest [type of wood,
                e.g., solid oak, reclaimed pine] and premium [type of leather,
                e.g., full-grain leather]..."]
              </p>
            </div>
            <div>
              <img
                src="https://picsum.photos/seed/craft_image_detail/600/400"
                alt="Craftsmanship - Attention to Detail"
                className="rounded-2xl shadow-lg w-full h-auto object-cover aspect-video mb-4 border border-outline/10"
              />
              <h3 className="text-2xl font-medium text-on-surface mb-2">
                Attention to Detail
              </h3>
              <p className="text-on-surface-variant/80 leading-relaxed">
                [Placeholder: Talk about the process – hand-stitching, carving
                techniques, finishing touches. What makes the process special?
                e.g., "Each item is crafted with time-honored techniques, from
                [specific technique] to the hand-applied [finish/detail]..."]
              </p>
            </div>
          </div>
        </section>

        {/* Meet the Artisan Section */}
        <section className="grid md:grid-cols-3 gap-10 md:gap-12 items-center">
          <div className="md:col-span-1">
            <img
              src="https://picsum.photos/seed/artisan_portrait/600/700"
              alt="[Your Dad's Name] - The Artisan"
              className="rounded-full shadow-xl w-full max-w-xs mx-auto object-cover aspect-square border-4 border-primary-container"
            />
          </div>
          <div className="md:col-span-2 text-center md:text-left">
            <h2 className="text-3xl font-semibold text-on-background mb-4">
              Meet the Artisan: [Your Dad's Name]
            </h2>
            <div className="space-y-4 text-on-surface-variant leading-relaxed">
              <p>
                [Placeholder: Introduce your dad. His background, years of
                experience, what he loves about his craft. e.g., "With over
                [Number] years of experience in [woodworking/leathercrafting],
                [Your Dad's Name] is the heart and soul behind our
                creations..."]
              </p>
              <p>
                [Placeholder: A personal quote or a sentence about his
                philosophy. e.g., "For [Your Dad's Name], each piece is more
                than just an object; it's a culmination of passion, patience,
                and a deep respect for the materials... 'I believe in creating
                items that not only look beautiful but also stand the test of
                time,' he says."]
              </p>
            </div>
          </div>
        </section>

        {/* Our Guiding Principles Section */}
        <section className="bg-surface-variant p-8 md:p-12 rounded-3xl shadow-lg border border-outline/20">
          <h2 className="text-3xl font-semibold text-on-surface-variant mb-8 text-center">
            Our Guiding Principles
          </h2>
          <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-4">
              {/* Optional: Add an icon component here if desired */}
              <h3 className="text-xl font-medium text-on-surface-variant mb-2">
                Our Mission
              </h3>
              <p className="text-on-surface-variant/80 text-sm leading-relaxed">
                [Placeholder: e.g., "To create beautiful, durable, and
                functional handcrafted goods that bring joy and utility to
                everyday life, while upholding traditions of quality
                craftsmanship."]
              </p>
            </div>
            <div className="p-4">
              {/* Optional: Add an icon component here if desired */}
              <h3 className="text-xl font-medium text-on-surface-variant mb-2">
                Commitment to Quality
              </h3>
              <p className="text-on-surface-variant/80 text-sm leading-relaxed">
                [Placeholder: e.g., "Every item is meticulously inspected to
                ensure it meets our highest standards of quality and durability,
                from material selection to the final stitch."]
              </p>
            </div>
            <div className="p-4">
              {/* Optional: Add an icon component here if desired */}
              <h3 className="text-xl font-medium text-on-surface-variant mb-2">
                Customer Satisfaction
              </h3>
              <p className="text-on-surface-variant/80 text-sm leading-relaxed">
                [Placeholder: e.g., "We are dedicated to providing an
                exceptional experience for our customers, from browsing our
                collection to receiving and enjoying their unique handcrafted
                piece."]
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
