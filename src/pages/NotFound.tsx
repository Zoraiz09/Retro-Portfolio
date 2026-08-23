import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Page, Container } from "../components/Layout";
import { Tag, Sticker, XMark, SlashRule } from "../components/ui";

export function NotFound() {
  return (
    <Page>
      <Container className="grid min-h-[60vh] place-items-center py-20 text-center">
        <div>
          <Tag dot="bg-coral" className="text-ink/60">
            ERROR // SIGNAL_LOST
          </Tag>
          <h1 className="display relative mt-5 text-[22vw] leading-none sm:text-9xl">
            <XMark className="absolute -top-2 right-0 h-10 w-10 animate-drift" color="#C4922C" />
            4
            <motion.span
              className="inline-block cursor-grab italic text-rust"
              animate={{ x: [0, -2, 2, -1, 1, 0], opacity: [1, 0.6, 1, 0.8, 1] }}
              transition={{ duration: 0.25, repeat: Infinity, repeatDelay: 2.4 }}
              whileHover={{ scale: 1.15, rotate: -8 }}
              whileTap={{ scale: 0.85, rotate: 12 }}
            >
              0
            </motion.span>
            4
          </h1>
          <SlashRule className="mx-auto mt-2 w-40" color="#E5561F" />
          <p className="mt-4 font-mono text-sm text-ink/65">
            This file was never written, or has been purged from the archive.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            <Sticker className="sticker-live bg-mustard text-ink" rotate={-3}>
              404 // NOT_FOUND
            </Sticker>
            <Sticker className="sticker-live bg-sky text-ink" rotate={2}>
              TRY THE ARCHIVE
            </Sticker>
          </div>
          <Link to="/" className="btn-slab mt-8">
            Return To Base
          </Link>
        </div>
      </Container>
    </Page>
  );
}
