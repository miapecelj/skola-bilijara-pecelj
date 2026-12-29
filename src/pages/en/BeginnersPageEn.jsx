import PageLayout, { PageSection, TextLink } from "../PageLayout";

export default function BeginnersPageEn() {
  return (
    <PageLayout
      title="Pool for Beginners"
      lead="Never played pool or billiards before, or just getting started? Learn the game the right way from your first lesson, with a coach who has more than 30 years of experience."
    >
      <PageSection title="Can I start with no experience?">
        <p>
          Yes. Most students come with no experience at all. The beginning is exactly when it
          matters most to learn the right fundamentals, because bad habits are much harder to fix
          later than learning things properly from day one.
        </p>
      </PageSection>

      <PageSection title="What you learn in the first lessons">
        <ul className="list-disc pl-6 space-y-1">
          <li>the right stance at the table</li>
          <li>holding the cue and making a bridge</li>
          <li>a straight stroke and aiming</li>
          <li>basic cue ball control</li>
          <li>the rules of the game and conduct at the table</li>
        </ul>
        <p>
          Once you've mastered the basics, we move on to shot technique, tactics and the mental
          side of the game.
        </p>
      </PageSection>

      <PageSection title="What progress looks like">
        <p>
          The pace depends on how often you train and what you want to achieve. Some students play
          recreationally, while others have gone on to compete through the school.
        </p>
        <blockquote className="border-l-4 border-green-500 pl-4 italic text-zinc-400">
          “As a coach, Đorđe has everything it takes to turn a beginner into a serious player.”
          <span className="block not-italic text-sm mt-2">Marko Jovanović, student</span>
        </blockquote>
      </PageSection>

      <PageSection title="Where the lessons take place">
        <p>
          Training takes place in Belgrade and, by arrangement, in Novi Sad. See{" "}
          <TextLink href="/en/pool-lessons-belgrade">pool lessons in Belgrade</TextLink> or{" "}
          <TextLink href="/en/pool-lessons-novi-sad">pool lessons in Novi Sad</TextLink>, and find
          answers about price and equipment on the <TextLink href="/en/faq">FAQ</TextLink> page.
        </p>
      </PageSection>
    </PageLayout>
  );
}
