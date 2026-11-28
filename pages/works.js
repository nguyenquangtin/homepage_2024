import { Container, SimpleGrid, Box } from '@chakra-ui/react'
import Layout from '../components/layouts/article'
import Section from '../components/section'
import { GridItem, WorkGridItem } from '../components/grid-item'
import Sc2SectionHeader from '../components/sc2/sc2-section-header'
import { ProtossCrystalGem } from '../components/sc2/protoss-ornament'
import { PROTOSS_LABELS, PLAIN_LABELS } from '../lib/protoss-terminology'
import { KHALA_GOLD_RGB } from '../lib/site-theme-context'

import thumbTTM from '../public/images/works/ttm.png'
import thumbTTMW from '../public/images/works/ttm_w.png'
import thumbLaravue from '../public/images/works/laravue.png'
import thumbVtve from '../public/images/works/vtv_giaitri.png'
import thumbShopware6 from '../public/images/works/shopware6.png'
import thumbEcomdyOffice from '../public/images/works/ecomdy-office.png'
import thumbPody from '../public/images/works/pody-ai.png'
import thumbEcomdyAiSuite from '../public/images/works/ecomdy-ai-suite.png'
import thumbSellGrow from '../public/images/works/sell-grow-ai.png'

// Gold seam with a centered khaydarin gem, replacing the plain Divider
// between chronicle tiers (LotV pass)
const SeamDivider = () => (
  <Box
    aria-hidden
    position="relative"
    my={6}
    h="1px"
    bg={`rgba(${KHALA_GOLD_RGB}, 0.25)`}
  >
    <Box position="absolute" top="-7px" left="50%" transform="translateX(-50%)">
      <ProtossCrystalGem />
    </Box>
  </Box>
)

const Works = () => (
  <Layout
    title="Works"
    description="Selected work by Tony Tin Nguyen: AI products like Pody.ai and Ecomdy AI Suite, TikTok ad-tech platforms, Shopware 6 open source and side projects."
  >
    <Container>
      <Sc2SectionHeader as="h1" mt={0} subtitle={PLAIN_LABELS.works}>
        {PROTOSS_LABELS.works}
      </Sc2SectionHeader>

      {/* AI products first: they back the "AI agent builder" positioning */}
      <Sc2SectionHeader subtitle={PLAIN_LABELS.aiProducts}>
        {PROTOSS_LABELS.aiProducts}
      </Sc2SectionHeader>

      <SimpleGrid columns={[1, 1, 2]} gap={6}>
        <Section>
          <GridItem
            href="https://pody.ai/"
            title="Pody.ai"
            thumbnail={thumbPody}
            tier="legendary"
            tags={['AI Video', 'Dubbing', 'TikTok Ads', 'SaaS']}
          >
            AI video ads generator: remake winning TikTok ads with your own
            product, remove captions, translate and dub into 13+ languages.
          </GridItem>
        </Section>

        <Section>
          <GridItem
            href="https://aisuite.ecomdymedia.com/"
            title="Ecomdy AI Suite"
            thumbnail={thumbEcomdyAiSuite}
            tier="epic"
            tags={['LLM', 'Analytics', 'TikTok API', 'SaaS']}
          >
            TikTok Ads AI for brands and agencies: multi-account reporting, an
            AI analyzer that explains what changed, creative scoring and
            WhatsApp alerts.
          </GridItem>
        </Section>

        <Section>
          <GridItem
            title="Sell-grow.ai"
            thumbnail={thumbSellGrow}
            tier="rare"
            tags={['AI', 'E-commerce', 'Fulfillment', 'Retired']}
          >
            All-in-one platform for sellers, fulfillment and advertisers. Now
            retired; the old domain belongs to another company.
          </GridItem>
        </Section>
      </SimpleGrid>

      <Section delay={0.05}>
        <SeamDivider />
      </Section>

      <SimpleGrid columns={[1, 1, 2]} gap={6}>
        <Section>
          <WorkGridItem
            id="ttm"
            title="TikTok Management"
            thumbnail={thumbTTM}
            tier="legendary"
            tags={['Vue', 'Laravel', 'TikTok API', 'SaaS']}
          >
            A SaaS tool for managing TikTok accounts and Fund management
          </WorkGridItem>
        </Section>

        <Section>
          <WorkGridItem
            id="ttm-whitelabel"
            title="TikTok Management Whitelabel"
            thumbnail={thumbTTMW}
            tier="legendary"
            tags={['Vue', 'Laravel', 'Whitelabel']}
          >
            The Whitelable system for TikTok Management. You want to be a TikTok
            Agency? This is the right choice.
          </WorkGridItem>
        </Section>
      </SimpleGrid>

      <Section delay={0.1}>
        <SeamDivider />

        <Sc2SectionHeader subtitle={PLAIN_LABELS.personalWorks}>
          {PROTOSS_LABELS.personalWorks}
        </Sc2SectionHeader>
      </Section>

      <SimpleGrid columns={[1, 1, 2]} gap={6}>
        <Section delay={0.15}>
          <WorkGridItem
            id="ecomdy-office"
            title="Ecomdy Office 3D"
            thumbnail={thumbEcomdyOffice}
            tier="epic"
            tags={['Three.js', 'WebGL', '3D', 'Personal']}
          >
            An interactive 3D map of the Ecomdy Media office in Da Nang, floor
            by floor.
          </WorkGridItem>
        </Section>
      </SimpleGrid>

      <Section delay={0.2}>
        <SeamDivider />

        <Sc2SectionHeader subtitle={PLAIN_LABELS.contribute}>
          {PROTOSS_LABELS.contribute}
        </Sc2SectionHeader>
      </Section>

      <SimpleGrid columns={[1, 1, 2]} gap={6}>
        <Section delay={0.3}>
          <WorkGridItem
            id="shopware6"
            thumbnail={thumbShopware6}
            title="Shopware 6"
            tier="epic"
            tags={['PHP', 'Symfony', 'Vue 3', 'OSS']}
          >
            Shopware 6 is an open headless commerce platform powered by Symfony
            7 and Vue.js 3.
          </WorkGridItem>
        </Section>
        <Section delay={0.3}>
          <WorkGridItem
            id="laravue"
            thumbnail={thumbLaravue}
            title="Laravue"
            tier="epic"
            tags={['Laravel', 'Vue', 'Element', 'OSS']}
          >
            Laravue is a beautiful dashboard combination of Laravel, Vue.js and
            the UI toolkit Element a.
          </WorkGridItem>
        </Section>
      </SimpleGrid>

      <Section delay={0.4}>
        <SeamDivider />

        <Sc2SectionHeader subtitle={PLAIN_LABELS.oldWorks}>
          {PROTOSS_LABELS.oldWorks}
        </Sc2SectionHeader>
      </Section>

      <SimpleGrid columns={[1, 1, 2]} gap={6}>
        <Section delay={0.5}>
          <WorkGridItem
            id="vtv_giaitri"
            thumbnail={thumbVtve}
            title="VTV GiaiTri"
            tier="rare"
            tags={['Web', 'Media', '2014']}
          >
            VTV Entertainment is an application that provides exclusive
            entertainment content from Vietnam Television Station.
          </WorkGridItem>
        </Section>
      </SimpleGrid>
    </Container>
  </Layout>
)

export default Works
export { getServerSideProps } from '../components/chakra'
