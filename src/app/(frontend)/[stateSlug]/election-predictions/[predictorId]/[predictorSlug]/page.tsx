import * as React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import ElectionPredictionMap from '@/components/ElectionPredictionMap'
import { getStateBySlug } from '@/config/states'
import { loadStateGeoJson } from '@/lib/loadStateGeoJson'
import {
  getElectionPredictionsData,
  predictorNameSlug,
  predictorHref,
} from '@/lib/electionPredictions'
import { getServerSideURL } from '@/utilities/getURL'

export const revalidate = 3600

interface Props {
  params: Promise<{ stateSlug: string; predictorId: string; predictorSlug: string }>
}

/**
 * The data loader falls back to the first predictor when the id is unknown, and returns an empty
 * dataset when the predictor has no forecasts for this state. Both cases are a 404 for this URL:
 * a predictor page only exists under the state(s) it actually made predictions for.
 */
const isPredictorForState = (
  data: Awaited<ReturnType<typeof getElectionPredictionsData>>,
  predictorId: string,
): boolean =>
  Boolean(data.selectedPredictor) &&
  data.selectedPredictor!.id === String(predictorId) &&
  data.availableYears.length > 0

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { stateSlug, predictorId } = await params
  const stateConfig = getStateBySlug(stateSlug)

  if (!stateConfig) {
    return { title: 'Not Found', robots: { index: false, follow: false, nocache: true } }
  }

  const initialData = await getElectionPredictionsData({
    stateCode: stateConfig.code,
    predictorId,
  })

  const predictor = initialData.selectedPredictor
  if (!predictor || !isPredictorForState(initialData, predictorId)) return { title: 'Not Found', robots: { index: false, follow: false, nocache: true } }

  const predictorName = predictor.name
  const stateName = stateConfig.name
  const baseUrl = getServerSideURL()
  const canonicalUrl = `${baseUrl}` + predictorHref(stateSlug, predictorId, predictorName)

  const ogImageUrl = `${baseUrl}/api/og/prediction/${predictorId}`

  const { calledSeats, tooCloseToCall } = initialData.summary
  // Forecast year comes from the predictor's own records for this state.
  const year = initialData.electionYear
  const description = `${predictorName}'s ${year} ${stateName} election forecast — ${calledSeats} seats called, ${tooCloseToCall} too close to call. Interactive assembly-level prediction map with party distributions and watchlist constituencies.`

  return {
    title: `${predictorName} - ${stateName} ${year} Election Prediction Map`,
    description,
    keywords: [
      `${predictorName} election prediction`,
      `${stateName} election ${year} forecast`,
      `${stateName} assembly prediction map`,
      `${stateName} election predictor`,
      `seat forecast ${year}`,
      'assembly constituency prediction',
      predictorNameSlug(predictorName),
      predictorName,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${predictorName} - ${stateName} ${year} Election Prediction Map`,
      description,
      type: 'website',
      url: canonicalUrl,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${predictorName} - ${stateName} Election Prediction ${year}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${predictorName} - ${stateName} ${year} Election Prediction Map`,
      description,
      images: [ogImageUrl],
    },
  }
}

export default async function PredictorPredictionMapPage({ params }: Props) {
  const { stateSlug, predictorId } = await params
  const stateConfig = getStateBySlug(stateSlug)

  if (!stateConfig) {
    notFound()
  }

  const initialData = await getElectionPredictionsData({
    stateCode: stateConfig.code,
    predictorId,
  })

  if (!isPredictorForState(initialData, predictorId)) {
    notFound()
  }

  return (
    <div className="relative h-[100dvh] overflow-hidden">
      <ElectionPredictionMap
        initialData={initialData}
        map={loadStateGeoJson(stateConfig)}
        stateCode={stateConfig.code}
        stateName={stateConfig.name}
      />
    </div>
  )
}
