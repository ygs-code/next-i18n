export default {
    name: 'common',
    initialState: {
        wh: {},
    },
    reducers: {
        setWH: (state, { payload }) => {
            state.wh = payload
        },
    },
}
