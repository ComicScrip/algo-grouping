/**
 * Return a new array containing grouped items of the original array.
 * Items of the original array are disributed in the most evenly possible manner across groups.
 * @param {Array} array The array containing the items to distribute
 * @param {Number} numberOfGroups The length of the returned array
 * @return {Array<Array>} The groups of items
 */

export default function distributeIntoGroups<ArrayElementType>(
  array: ArrayElementType[],
  numberOfGroups: number
): ArrayElementType[][] {
  const groupsOfStudents: any[][] = Array.from({ length: numberOfGroups }, () => [])

  let groupIndex = 0
  array.forEach((currentElement) => {
    groupsOfStudents[groupIndex++ % numberOfGroups].push(currentElement)
  })

  return groupsOfStudents
}

/*
export default function distributeIntoGroups(
  array: string[],
  numberOfGroups: number
): string[][] {

  const groupsOfStudents: string[][] = []
  for (let i = 0; i < numberOfGroups; i++) {
    groupsOfStudents.push([])
  }

  let groupIndex = 0

  for (let arrayIndex = 0; arrayIndex < array.length; arrayIndex++) {

    const currentElement = array[arrayIndex]
    groupsOfStudents[groupIndex].push(currentElement)
    groupIndex++
    if (groupIndex >= numberOfGroups) groupIndex = 0
  }

  return groupsOfStudents
}
*/