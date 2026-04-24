import React, { memo } from 'react'
import PropTypes from 'prop-types'
import { Grid, Skeleton } from '../../../components'
import Card from './Card'
import { formatNumber } from '../../../commons/utils/formatNumber'
import { DASHBOARD_LABELS, COLORS } from '../../../commons/constants/appConstants'

function Board({ data }) {
  const { cases, todayDeaths, recovered, deaths, todayCases } = data

  const getValue = (value) => value ? formatNumber(value) : <Skeleton variant="text" width={182} height={60} />

  return (
    <Grid container spacing={4}>
      <Grid item xs={12} md={3}>
        <Card value={getValue(cases)} label={DASHBOARD_LABELS.TOTAL_CASES} color={COLORS.CASES} />
      </Grid>
      <Grid item xs={12} md={3}>
        <Card value={getValue(todayDeaths)} label={DASHBOARD_LABELS.TODAY_DEATHS} color={COLORS.TODAY_DEATHS} />
      </Grid>
      <Grid item xs={12} md={3}>
        <Card value={getValue(todayCases)} label={DASHBOARD_LABELS.TODAY_CASES} color={COLORS.TODAY_CASES} />
      </Grid>
      <Grid item xs={12} md={3}>
        <Card value={getValue(deaths)} label={DASHBOARD_LABELS.TOTAL_DEATHS} color={COLORS.DEATHS} />
      </Grid>
      <Grid item xs={12} md={3}>
        <Card value={getValue(recovered)} label={DASHBOARD_LABELS.RECOVERED} color={COLORS.RECOVERED} />
      </Grid>
    </Grid>
  )
}

export default memo(Board)