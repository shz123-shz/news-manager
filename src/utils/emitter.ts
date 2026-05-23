import mitt from 'mitt'
const emitter = mitt()//emitter能绑定事件，也能触发事件

emitter.on('foo', (e) => {console.log('foo事件被触发了', e)})//绑定事件
emitter.emit('foo', { name: '张三' })//触发事件
emitter.off('foo')//解绑事件
emitter.all//查看所有事件
export default emitter
