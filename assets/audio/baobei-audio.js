/* Baobei Panda · 2 looping arrangements & 12 one-shots. Requires a user gesture. */
(function (global) {
  'use strict';
  const script = document.currentScript;
  const here = script?.src ? new URL('.', script.src).href : './';
  const songs = ['bamboo-sunshine','study-grove'];
  const sounds = ['hello','tap','select','flip','hint','correct','retry','bamboo','streak','next','level-up','complete'];
  const clamp = n => Math.min(1, Math.max(0, Number(n) || 0));
  class BaobeiAudio {
    constructor({base=here, read, music=.3, effects=.75}={}) {
      this.read = read || (async id => {
        const response = await fetch(new URL(id+'.mp3',new URL(base,document.baseURI)));
        if (!response.ok) throw new Error('Audio '+id+': HTTP '+response.status);
        return response.arrayBuffer();
      });
      this.cache = new Map();
      this.song = songs[0];
      this.musicLevel = clamp(music);
      this.fxLevel = clamp(effects);
      this.offset = this.version = this.fxVersion = 0;
      this.voice = this.muted = false;
      this.track = this.fx = null;
    }
    async unlock() {
      if (!this.ctx) {
        this.ctx = new (global.AudioContext || global.webkitAudioContext)();
        const bus = (value,target) => {
          const node = this.ctx.createGain();
          node.gain.value = value;
          node.connect(target);
          return node;
        };
        this.master = bus(this.muted?0:1,this.ctx.destination);
        this.bg = bus(this.voice ? this.musicLevel*.18 : this.musicLevel,this.master);
        this.effects = bus(this.fxLevel,this.master);
      }
      if (this.ctx.state !== 'running') await this.ctx.resume();
    }
    async load(id) {
      if (!songs.includes(id) && !sounds.includes(id)) throw new Error('Unknown audio '+id);
      if (!this.cache.has(id)) {
        const request = Promise.resolve(this.read(id)).then(bytes=>this.ctx.decodeAudioData(bytes))
          .catch(err=>{this.cache.delete(id);throw err;});
        this.cache.set(id,request);
      }
      return this.cache.get(id);
    }
    async preload(ids=sounds) {
      await this.unlock();
      return Promise.all(ids.map(id=>this.load(id)));
    }
    _ramp(node,value,tau=.015) {
      if (!node) return;
      node.gain.setTargetAtTime(value,this.ctx.currentTime,tau);
    }
    setMusicVolume(value) {
      this.musicLevel=clamp(value);
      this._ramp(this.bg,this.voice ? this.musicLevel*.18 : this.musicLevel,.028);
    }
    setEffectVolume(value) {
      this.fxLevel=clamp(value);
      this._ramp(this.effects,this.fxLevel);
    }
    setVoiceActive(value) {
      this.voice=!!value;
      this.setMusicVolume(this.musicLevel);
    }
    mute(value=true) {
      this.muted=!!value;
      this._ramp(this.master,this.muted ? 0 : 1);
    }
    get playing(){return !!this.track;}
    get time(){return this.track ? (this.offset+this.ctx.currentTime-this.track.start)%64 : this.offset;}
    _fadeOut(item,secs) {
      if (!item) return;
      const now=this.ctx.currentTime, param=item.gain.gain;
      if (typeof param.cancelAndHoldAtTime==='function') param.cancelAndHoldAtTime(now);
      else { const v=param.value; param.cancelScheduledValues(now); param.setValueAtTime(v,now); }
      param.linearRampToValueAtTime(0,now+secs);
      item.src.stop(now+secs+.005);
    }
    _play(buffer,loop,offset,fade) {
      const ctx=this.ctx, src=ctx.createBufferSource(), gain=ctx.createGain();
      src.buffer=buffer;
      src.loop=loop;
      let intro=0;
      if (loop) {
        // Some decoders ignore the trim information in the MP3 header.
        if (buffer.duration > 64.025) intro=Math.min(buffer.duration-64,1105/48000);
        src.loopStart=intro;
        src.loopEnd=Math.min(buffer.duration,intro+64);
      }
      src.connect(gain);
      gain.connect(loop?this.bg:this.effects);
      const start=ctx.currentTime;
      gain.gain.setValueAtTime(0,start);
      gain.gain.linearRampToValueAtTime(1,start+fade);
      const node={src,gain,start};
      src.onended=()=>{
        if(this.fx===node) this.fx=null;
        src.disconnect(); gain.disconnect();
      };
      src.start(start,intro+offset);
      return node;
    }
    async playMusic(id=this.song,offset) {
      if (!songs.includes(id)) throw new Error('Unknown music '+id);
      const ticket=++this.version;
      await this.unlock();
      const buffer=await this.load(id);
      if(ticket!==this.version) return false;
      const pos=offset==null ? this.time : ((Number(offset)%64)+64)%64;
      const fade=this.track && id!==this.song ? .145 : .027;
      this._fadeOut(this.track,fade);
      this.offset=pos;
      this.song=id;
      this.track=this._play(buffer,true,pos,fade);
      return true;
    }
    pauseMusic() {
      ++this.version;
      this.offset=this.time;
      this._fadeOut(this.track,.05);
      this.track=null;
    }
    stopMusic(){ this.pauseMusic(); this.offset=0; }
    stopEffects(){
      ++this.fxVersion;
      this._fadeOut(this.fx,.012);
      this.fx=null;
    }
    async play(id) {
      if (!sounds.includes(id)) throw new Error('Unknown effect '+id);
      const ticket=++this.fxVersion;
      await this.unlock();
      const buffer=await this.load(id);
      if (ticket!==this.fxVersion) return false;
      this._fadeOut(this.fx,.012);
      this.fx=this._play(buffer,false,0,.0015);
      return true;
    }
    async dispose(){
      this.stopMusic();this.stopEffects();this.cache.clear();
      if(this.ctx) await this.ctx.close();
      this.ctx=this.master=this.bg=this.effects=null;
    }
  }
  BaobeiAudio.music=Object.freeze(songs);
  BaobeiAudio.sounds=Object.freeze(sounds);
  global.BaobeiAudio=BaobeiAudio;
})(window);
