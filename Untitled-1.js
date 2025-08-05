(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
var rect; // used to reference frame bounds
lib.ssMetadata = [
		{name:"Untitled_1_atlas_1", frames: [[497,670,405,58],[0,0,1000,668],[0,670,495,202]]}
];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.CachedBmp_1 = function() {
	this.initialize(ss["Untitled_1_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.backgroundawal = function() {
	this.initialize(ss["Untitled_1_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.backgroundgambarbutton44 = function() {
	this.initialize(ss["Untitled_1_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.Tween4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#0000FF","#FFFFFF","#0000FF"],[0.471,0.498,0.525],-461.4,0,461.5,0).s().p("EhIGAGnIAAtMMCQNAAAIAANMg");
	this.shape.setTransform(0.025,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-461.4,-42.2,923,84.5);
p.frameBounds = [rect];


(lib.Tween3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#0000FF","#FFFFFF","#0000FF"],[0.471,0.498,0.525],-461.4,0,461.5,0).s().p("EhIGAGnIAAtMMCQNAAAIAANMg");
	this.shape.setTransform(-0.025,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-461.5,-42.2,923,84.5);
p.frameBounds = [rect];


(lib.StartAwal = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	var sprImg_shape = cjs.SpriteSheetUtils.extractFrame(ss["Untitled_1_atlas_1"],2);
	sprImg_shape.onload = function(){
		this.shape.graphics.bf(sprImg_shape, null, new cjs.Matrix2D(0.202,0,0,0.202,-50,-20.4)).s().p("AnzDMIAAmXIPnAAIAAGXg")
	}.bind(this);
	this.shape.setTransform(0,0.025);

	this.shape_1 = new cjs.Shape();
	var sprImg_shape_1 = cjs.SpriteSheetUtils.extractFrame(ss["Untitled_1_atlas_1"],2);
	sprImg_shape_1.onload = function(){
		this.shape_1.graphics.bf(sprImg_shape_1, null, new cjs.Matrix2D(0.218,0,0,0.218,-53.9,-22)).s().p("AocDdIAAm5IQ5AAIAAG5g")
	}.bind(this);
	this.shape_1.setTransform(0,0.025);

	this.shape_2 = new cjs.Shape();
	var sprImg_shape_2 = cjs.SpriteSheetUtils.extractFrame(ss["Untitled_1_atlas_1"],2);
	sprImg_shape_2.onload = function(){
		this.shape_2.graphics.bf(sprImg_shape_2, null, new cjs.Matrix2D(0.179,0,0,0.179,-44.1,-18)).s().p("Am5C0IAAlnINzAAIAAFng")
	}.bind(this);
	this.shape_2.setTransform(0,0.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-20.4,100.1,40.8);
p.frameBounds = [rect, new cjs.Rectangle(-54,-22,108.1,44.2), rect=new cjs.Rectangle(-44.2,-18,88.4,36.1), rect];


(lib.JudulCover = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("AMnB/Qgbg3AAhIQAAgzAMgqQAMgqAXgXQAYgXAfAAQAXAAAXAMQAYAMATAXIgnBqQgZgXgUAAQgOAAgJAOQgIAOAAAXQAAAqAeAAIAAg3IBRAAIAAC+QgyAFgRAAQhDAAgag3gAGdCbIAUh2QAIAaAOAQQANAPALAAQAGAAAEgGQADgGABgIQgBgIgDgHQgEgHgQgNQgPgLgJgLQgKgLgHgTQgIgUABgeQgBg7AXgeQAWgdAsAAQAnAAAjAXIgVBvQgUgzgZAAQgPAAAAAVQAAAGAEAHQAFAHATAOQAWAQALANQALANAGATQAGAVgBAbQABA5gXAdQgWAegsAAQgxAAgjgbgAycCcQgYgagKgqQgIgrgBhEIAAiZIBSAAIAACkQAAAZACAHQACAHAFAAQAHAAACgMQACgNAAgdIAAiVIBSAAIAACgQAABogdAvQgcAvgkAAQgZAAgXgagA2CB/Qgag3AAhIQAAgzANgqQAMgqAXgXQAWgXAhAAQAWAAAXAMQAYAMAUAXIgoBqQgYgXgWAAQgNAAgIAOQgJAOAAAXQAAAqAdAAIAAg3IBSAAIAAC+QgxAFgSAAQhEAAgag3gAt1CzIgohvIAABsIhRAAIAAlgIA7AAIAqB4IAAh4IBSAAIAAFjgA34CzIgnhvIAABsIhSAAIAAlgIA6AAIArB4IAAh4IBRAAIAAFjgAfECwIAAjDIgoAAIAAidICjAAIAACdIgpAAIAADDgAdZCwIgLg7Ig7AAIgLA7IhSAAIBAlgIB0AAIBAFggAchAhIAfAAIgPhWgAYQCwIAAlgIBvAAQAkAAATAjQATAiAAAzQAAAxgSAiQgSAigaAAQgVAAgUgeIAACRgAZigXQADACADAAQAKAAAFgLQAGgLAAgSQAAgSgFgKQgFgLgJAAIgIAAgAWbCwIAAiwIgfBEIgfhEIAACwIhRAAIAAlgIBOAAIAiBKIAhhKIBPAAIAAFggARaCwIAAlgICZAAIAABZIhHAAIAAArIAxAAIAABYIgxAAIAAAsIBHAAIAABYgAPlCwIAAlgIBRAAIAAFggAJgCwIAAlgICZAAIAABZIhIAAIAAArIAxAAIAABYIgxAAIAAAsIBIAAIAABYgADyCwQgDhDgIggQgIgfgSAAIAACCIhRAAIAAlgIB4AAQAfAAATAeQARAfAAAtQAAAygVAbQAeBBAGBogADNgjIADAAQAVAAABghQAAgOgFgLQgEgKgKAAIgGAAgAAZCwIgLg7Ig7AAIgLA7IhRAAIBAlgIBzAAIBAFggAgeAhIAeAAIgQhWgAj0CwIAAjDIgqAAIAAidICkAAIAACdIgpAAIAADDgAlgCwIgKg7Ig8AAIgLA7IhRAAIA/lgIB1AAIA/FggAmXAhIAeAAIgQhWgArBCwIAAlgIBbAAQAwAAAbA0QAbA0gBBIQABAvgMAqQgMApgYAXQgXAXghAAgApwApIACAAQAPAAAGgKQAHgKAAgVQAAgpgZAAIgFAAgA7UCwIgLg7Ig8AAIgLA7IhRAAIBAlgIB0AAIBAFggA8MAhIAeAAIgQhWgEgg+ACwIAAlgIBzAAQAkAAASAbQARAaAAAuQAAAxgXAbQAOANAHATQAIATAAAdQAAAsgRAbQgRAagdAAgA/sBiIACAAQAOAAAGgIQAGgIAAgUQAAgogXAAIgFAAgA/sgkIACAAQANAAAFgIQAGgIAAgTQAAgigWAAIgEAAg");
	var mask_graphics_59 = new cjs.Graphics().p("AMnB/Qgbg3AAhIQAAgzAMgqQAMgqAXgXQAYgXAfAAQAXAAAXAMQAYAMATAXIgnBqQgZgXgUAAQgOAAgJAOQgIAOAAAXQAAAqAeAAIAAg3IBRAAIAAC+QgyAFgRAAQhDAAgag3gAGdCbIAUh2QAIAaAOAQQANAPALAAQAGAAAEgGQADgGABgIQgBgIgDgHQgEgHgQgNQgPgLgJgLQgKgLgHgTQgIgUABgeQgBg7AXgeQAWgdAsAAQAnAAAjAXIgVBvQgUgzgZAAQgPAAAAAVQAAAGAEAHQAFAHATAOQAWAQALANQALANAGATQAGAVgBAbQABA5gXAdQgWAegsAAQgxAAgjgbgAycCcQgYgagKgqQgIgrgBhEIAAiZIBSAAIAACkQAAAZACAHQACAHAFAAQAHAAACgMQACgNAAgdIAAiVIBSAAIAACgQAABogdAvQgcAvgkAAQgZAAgXgagA2CB/Qgag3AAhIQAAgzANgqQAMgqAXgXQAWgXAhAAQAWAAAXAMQAYAMAUAXIgoBqQgYgXgWAAQgNAAgIAOQgJAOAAAXQAAAqAdAAIAAg3IBSAAIAAC+QgxAFgSAAQhEAAgag3gAt1CzIgohvIAABsIhRAAIAAlgIA7AAIAqB4IAAh4IBSAAIAAFjgA34CzIgnhvIAABsIhSAAIAAlgIA6AAIArB4IAAh4IBRAAIAAFjgAfECwIAAjDIgoAAIAAidICjAAIAACdIgpAAIAADDgAdZCwIgLg7Ig7AAIgLA7IhSAAIBAlgIB0AAIBAFggAchAhIAfAAIgPhWgAYQCwIAAlgIBvAAQAkAAATAjQATAiAAAzQAAAxgSAiQgSAigaAAQgVAAgUgeIAACRgAZigXQADACADAAQAKAAAFgLQAGgLAAgSQAAgSgFgKQgFgLgJAAIgIAAgAWbCwIAAiwIgfBEIgfhEIAACwIhRAAIAAlgIBOAAIAiBKIAhhKIBPAAIAAFggARaCwIAAlgICZAAIAABZIhHAAIAAArIAxAAIAABYIgxAAIAAAsIBHAAIAABYgAPlCwIAAlgIBRAAIAAFggAJgCwIAAlgICZAAIAABZIhIAAIAAArIAxAAIAABYIgxAAIAAAsIBIAAIAABYgADyCwQgDhDgIggQgIgfgSAAIAACCIhRAAIAAlgIB4AAQAfAAATAeQARAfAAAtQAAAygVAbQAeBBAGBogADNgjIADAAQAVAAABghQAAgOgFgLQgEgKgKAAIgGAAgAAZCwIgLg7Ig7AAIgLA7IhRAAIBAlgIBzAAIBAFggAgeAhIAeAAIgQhWgAj0CwIAAjDIgqAAIAAidICkAAIAACdIgpAAIAADDgAlgCwIgKg7Ig8AAIgLA7IhRAAIA/lgIB1AAIA/FggAmXAhIAeAAIgQhWgArBCwIAAlgIBbAAQAwAAAbA0QAbA0gBBIQABAvgMAqQgMApgYAXQgXAXghAAgApwApIACAAQAPAAAGgKQAHgKAAgVQAAgpgZAAIgFAAgA7UCwIgLg7Ig8AAIgLA7IhRAAIBAlgIB0AAIBAFggA8MAhIAeAAIgQhWgEgg+ACwIAAlgIBzAAQAkAAASAbQARAaAAAuQAAAxgXAbQAOANAHATQAIATAAAdQAAAsgRAbQgRAagdAAgA/sBiIACAAQAOAAAGgIQAGgIAAgUQAAgogXAAIgFAAgA/sgkIACAAQANAAAFgIQAGgIAAgTQAAgigWAAIgEAAg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:0.6,y:-0.075}).wait(59).to({graphics:mask_graphics_59,x:0.6,y:-0.075}).wait(1));

	// Layer_2
	this.instance = new lib.Tween3("synched",0);
	this.instance.setTransform(-244.45,0.3);

	this.instance_1 = new lib.Tween4("synched",0);
	this.instance_1.setTransform(242.5,0.3);

	var maskedShapeInstanceList = [this.instance,this.instance_1];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},59).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true,x:242.5},59).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-210.5,-18.3,422.2,36.5);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


// stage content:
(lib.Untitled1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0];
	// timeline functions:
	this.frame_0 = function() {
		/* Stop at This Frame
		The  timeline will stop/pause at the frame where you insert this code.
		Can also be used to stop/pause the timeline of movieclips.
		*/
		
		this.stop();
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.start.addEventListener("click", fl_ClickToGoToAndStopAtFrame_2.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_2()
		{
			this.gotoAndStop(5);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// Teks_animasi
	this.instance = new lib.CachedBmp_1();
	this.instance.setTransform(306.95,192.15,0.5,0.5);

	this.instance_1 = new lib.JudulCover();
	this.instance_1.setTransform(410.55,261.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).to({state:[]},1).wait(1));

	// Tombol_fungsi
	this.start = new lib.StartAwal();
	this.start.name = "start";
	this.start.setTransform(401.55,355.05);
	new cjs.ButtonHelper(this.start, 0, 1, 2, false, new lib.StartAwal(), 3);

	this.timeline.addTween(cjs.Tween.get(this.start).to({_off:true},1).wait(1));

	// Background_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#666666").s().p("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");
	this.shape.setTransform(412.65,240.75);

	this.timeline.addTween(cjs.Tween.get(this.shape).to({_off:true},1).wait(1));

	// Background_utama
	this.instance_2 = new lib.backgroundawal();
	this.instance_2.setTransform(-5,-10,0.8119,0.6233);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = rect = new cjs.Rectangle(104.6,190,1102.3,416.4);
p.frameBounds = [rect, new cjs.Rectangle(395,190,811.9,416.4)];
// library properties:
lib.properties = {
	id: '1088800533B87049A734C324FB171BE5',
	width: 800,
	height: 400,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/Untitled_1_atlas_1.png", id:"Untitled_1_atlas_1"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['1088800533B87049A734C324FB171BE5'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;