import { createClient } from '@/prismicio'
import { SliceZone } from '@prismicio/react'
import { components } from '@/slices'


export default async function Home() {
  const client = createClient()

  let pageData = null
  // let error = null

  try {
    pageData = await client.getSingle('marketing_page')
  } catch (e) {
    // error = 'Not connected to Prismic yet'
    console.log(e)
  }

  return (
    <main>
      <SliceZone slices={pageData?.data.slices} components={components} />
    </main>
  );
}
