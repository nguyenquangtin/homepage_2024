import { Container } from '@chakra-ui/react'
import Layout from '../components/layouts/article'
import Section from '../components/section'
import Paragraph from '../components/paragraph'
import Sc2SectionHeader from '../components/sc2/sc2-section-header'
import FaqPanel from '../components/sc2/faq-panel'
import LastUpdatedNote from '../components/last-updated-note'
import { FAQ_UPDATED } from '../lib/page-updated-dates'
import shareImage from '../public/images/og/faq.jpg'

const Faq = () => (
  <Layout
    title="FAQ"
    image={shareImage}
    description="Common questions about Tony Tin Nguyen: background, results, availability for hire, time zone, tech stack and the Coder Horizon newsletter."
  >
    <Container>
      <Sc2SectionHeader as="h1" mt={0} subtitle="Common questions">
        FAQ
      </Sc2SectionHeader>
      <Section delay={0.05}>
        <Paragraph>
          Short answers to what people usually ask before getting in touch.
          Anything else, just email me.
        </Paragraph>
        <FaqPanel />
        <LastUpdatedNote date={FAQ_UPDATED} />
      </Section>
    </Container>
  </Layout>
)

export default Faq
