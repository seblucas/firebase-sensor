import ObjectToArray from '@/helper/object2array'

describe('ObjectToArray', () => {
  it.each([null, undefined, false, '', 0])('returns an empty array for %p', (value) => {
    expect(ObjectToArray(value)).toEqual([])
  })

  it('adds the Firebase key as id', () => {
    expect(ObjectToArray({
      first: { name: 'First' },
      second: { name: 'Second' }
    })).toEqual([
      { id: 'first', name: 'First' },
      { id: 'second', name: 'Second' }
    ])
  })
})
