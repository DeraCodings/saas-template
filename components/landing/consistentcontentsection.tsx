"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";

export default function ConsistentContentSection() {
  return (
    <section className="bg-white dark:bg-gray-950 py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h2
          className="text-3xl md:text-5xl font-semibold text-gray-900 dark:text-white mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Consistent Content, Without the Constant Effort
        </motion.h2>

        <motion.p
          className="text-lg text-gray-600 dark:text-gray-300 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Your audience sees a professional presence everywhere, while you do
          the work once.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-10 mb-12">
          <motion.div
            className="p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm bg-gray-50 dark:bg-gray-900"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">
              1. Input
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              You write one great blog post or article.
            </p>
          </motion.div>

          <motion.div
            className="p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm bg-gray-50 dark:bg-gray-900"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">
              2. Process
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              RepurposeAI extracts key insights and applies the best post
              templates.
            </p>
          </motion.div>

          <motion.div
            className="p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm bg-gray-50 dark:bg-gray-900"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">
              3. Output
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              You get a week’s worth of platform-optimized content for LinkedIn
              & Twitter.
            </p>
          </motion.div>
        </div>

        <motion.p
          className="text-lg text-gray-700 dark:text-gray-300 mb-8 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Maintain a single, consistent brand voice across all your social
          channels — automatically.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Button
            size="lg"
            asChild
            className="bg-primary-blue hover:bg-primary-blue/90 text-white px-16 w-full md:w-auto justify-center"
          >
            <Link
              href="/samples"
              // className="inline-flex items-center justify-center px-6 py-3 text-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-full transition-all duration-300"
            >
              Get 5 Free Posts
              {/* <ArrowRight className="ml-2 w-5 h-5" /> */}
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
