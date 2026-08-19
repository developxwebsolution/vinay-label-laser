"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { whyChooseUs } from "@/data/site";

export default function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28 border-t border-[#E7E7E7]">
      <div className="container-xl grid grid-cols-1 lg:grid-cols-12 gap-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5"
        >
          <p className="eyebrow mb-3">Why Choose Us</p>
          <h2 className="font-display text-3xl sm:text-4xl leading-[1.1]">
            Details Matter. <br />
            We Make Them Count.
          </h2>
          <div className="relative mt-10 aspect-[4/3] border border-[#E7E7E7] overflow-hidden hidden lg:block">
            <Image
              src="/images/quality-1.svg"
              alt="Close-up of finished label edge detail"
              fill
              className="object-cover"
              sizes="40vw"
            />
          </div>
        </motion.div>

        <div className="lg:col-span-7">
          {whyChooseUs.map((item, i) => (
            <motion.div
              key={item.index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="flex gap-6 py-6 border-b border-[#E7E7E7] first:border-t"
            >
              <span className="font-mono text-sm text-[#C9A86A] pt-1 w-8 shrink-0">
                {item.index}
              </span>
              <div>
                <h3 className="font-display text-xl">{item.title}</h3>
                <p className="text-sm text-[#6B6B6B] mt-2 leading-relaxed max-w-md">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
