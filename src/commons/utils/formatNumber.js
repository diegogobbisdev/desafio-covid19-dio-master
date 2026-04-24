/**
 * Formata um número para a localidade pt-BR
 * @param {number} number - O número a ser formatado
 * @returns {string} - Número formatado
 */
export function formatNumber(number) {
  if (!number && number !== 0) return '-'
  
  return new Intl.NumberFormat('pt-BR', {
    style: 'decimal',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(number)
}

/**
 * Formata um número para percentual
 * @param {number} value - O valor a ser formatado
 * @param {number} total - O total para cálculo do percentual
 * @returns {string} - Percentual formatado
 */
export function formatPercent(value, total) {
  if (!value || !total) return '-'
  
  const percent = (value / total) * 100
  return `${percent.toFixed(2)}%`
}
