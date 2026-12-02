# WASD Mouse Dweet Breakdown

https://www.dwitter.net/d/34522

But how does it work?

## Original
A lot of the logic was created by the original https://www.dwitter.net/d/23034 , but a bit simplified and reworked to get WASD buttons working. Here is the original, for reference.

```js
eval(unescape(escape`󩌽󭼽󪬽󨼮󭽩󩍴󪍼󟝴󟽯󫭭󫽵󬽥󫝯󭭥󟝥󟜾󤬫󟝍󛜨󣜽󩜮󮌯󜼰󚜺󦌽󦬽󤬽󣜽󝜊󩭯󬬨󨜽󤼨󤬩󛍢󟝃󚍒󚜻󪬻󩌫󟜮󜜩󚍘󚼨󠜽󪬯󭼪󩌭󩌯󜬩󚭢󛝤󚭡󯍚󛝁󚭡󛝤󚭢󚜥󞜾󜭼󯍸󛭦󪝬󫍒󩝣󭌨󪬭󛜬󝜴󜌭󜝥󜼯󩌬󜜭󜜯󩌬󜭥󜼯󩌬󩌽󚌱󛜱󛽤󛽤󚜯󜭥󝌬󦌭󟝤󚭡󛍚󛜽󩌪󨬩`.replace(/u../g,'')))
```
#### Decompressed
```js
d=w=j=c.width|=t?onmousemove=e=>R+=M-(M=e.x/30):X=Z=R=M=5
for(a=S(R),b=C(R);j;d+=.1)(X+(A=j/w*d-d/2)*b-d*a|Z-A*a-d*b)%9>2||x.fillRect(j--,540-1e3/d,1-1/d,2e3/d,d=(1-1/d/d)/2e4,X-=d*a,Z-=d*b)
```

#### Better formatted and slightly rearranged so you can see similarities

```js
d=w=j=c.width|=t

if(t){
    onmousemove=e=>{
        R+=M-(M=e.x/30)
    }
} else {
    X=Z=R=M=5
}

a=S(R);
b=C(R);

for(;j;d+=.1){
    A=j/w*d-d/2

    if((X+A*b-d*a|Z-A*a-d*b)%9>2){
    }else{
        x.fillRect(j--,540-1e3/d,1-1/d,2e3/d);
        d=(1-1/d/d)/2e4;
        X-=d*a;
        Z-=d*b;
    }
}
```

## dweet 34522
```js
eval(unescape(escape`𩡯𬠨𭰽𪠽𨰮𭱩𩁴𪁼👴🱊👛𨠽𠰨𥀩𛀬𨐽𤰨𥀩𛁯𫡫𩑹𩁯𭱮👥🐾𚁘𚰽𢡛𪐽𩐮𭱨𪑣𪀦𝡝𛰹𛁚𚰽𢡛𪐫𜠦𝡝𛰹𚐬𛑢𛀬𛑡𧐺𦀽𦠽𝰻𪠻𤠽𦀭𤠪𤰨𡀽𥀫𪠯𭰭𛠵𚐦𦠫𤠪𠰨𡀩🱒𚰮𜐺𘑸𛡦𪑬𫁒𩑣𭀨𪠭𛐬𝐴𜀭𜑥𜰯𤠬𜠯𤠬𭰯𤠩𚑯𫡭𫱵𬱥𫑯𭡥👥🐾𥀽𩐮𮀯𞐰`.replace(/u../g,'')))
```
This just barely sneaks in at 140 characters.


### Replace eval with throw to get the page to output:

```js
for(w=j=c.width|=t?J=[b=C(T),,a=S(T),onkeydown=e=>(X+=J[i=e.which&6]/9,Z+=J[i+2&6]/9),-b,,-a]:X=Z=7;j;R=X-R*S(D=T+j/w-.5)&Z+R*C(D)?R+.1:!x.fillRect(j--,540-1e3/R,2/R,w/R))onmousemove=e=>T=e.x/90
```
This is 194 characters, the maximum allowed length before this compression technique.
You'll notice that just the key + mouse handlers `onkeydown=e=>` and `onmousemove=e=>` take up an entire 28 characters, leaving us just 166 for the rest of the logic.

## Basic structure
Let's break this down, first by formatting it a bit better.

```js
for(
        w=j=c.width|=t?J=[b=C(T),,a=S(T),onkeydown=e=>(X+=J[i=e.which&6]/9,Z+=J[i+2&6]/9),-b,,-a]:X=Z=7;
        j;
        R=X-R*S(D=T+j/w-.5)&Z+R*C(D)?R+.1:!x.fillRect(j--,540-1e3/R,2/R,w/R)){
    onmousemove=e=>T=e.x/90
}
```

Everything between `for(` and the first `;` can be moved to before the for loop. Everything between the second `;` of the for loop and the `)` can be moved into the for loop, after the body.

```js
w=j=c.width|=t?J=[b=C(T),,a=S(T),onkeydown=e=>(X+=J[i=e.which&6]/9,Z+=J[i+2&6]/9),-b,,-a]:X=Z=7
for(;j;){
    onmousemove=e=>T=e.x/90
    R=X-R*S(D=T+j/w-.5)&Z+R*C(D)?R+.1:!x.fillRect(j--,540-1e3/R,2/R,w/R)
}
```

Let's make the `J` array look a bit better, and make the ternary operator look like an if else.

```js
w=j=c.width|=t?J=[
    b=C(T),
    ,
    a=S(T),
    onkeydown=e=>(X+=J[i=e.which&6]/9,Z+=J[i+2&6]/9),
    -b,
    ,
    -a
]:X=Z=7
for(;j;){
    onmousemove=e=>T=e.x/90
    R=X-R*S(D=T+j/w-.5)&Z+R*C(D)
        ?R+.1
        :!x.fillRect(j--,540-1e3/R,2/R,w/R)
}
```

Still looks like a lot so let's explain a few things to help format it.


First off, the `onmousemove` in the for loop body. 
While probably not performant, it is perfectly fine to reinitialize the `onmousemove` handler on each iteration of the loop.
I did this to save a few char, as otherwise we'd need have nothing between the `for(;;` and the `)`, or a spare `;` in the for loop body.
These "empty spaces" are great for declaring variables, as otherwise we'd need a new line or a `;` to declare something.
Remember we need every last char here.
So instead of a `;` in the for loop body, we just redeclared `onmousemove`.
We could swap the locations of `onkeydown` and `onmousemove`, but this seemed a bit more performant.

In any case, we can move the onmouse move to the top, to just declare it once.

```js
onmousemove=e=>T=e.x/90
w=j=c.width|=t?J=[
    b=C(T),
    ,
    a=S(T),
    onkeydown=e=>(X+=J[i=e.which&6]/9,Z+=J[i+2&6]/9),
    -b,
    ,
    -a
]:X=Z=7
for(;j;){
    R=X-R*S(D=T+j/w-.5)&Z+R*C(D)
        ?R+.1
        :!x.fillRect(j--,540-1e3/R,2/R,w/R)
}
```

For reasons that will become clear soon, we can also move the `onkeydown` declaration to the top, out of the `J` array.
We are still redefining the event handlers every 1/60 s even though they don't change, but this was the only way to save chars.

```js
onmousemove=e=>T=e.x/90;
onkeydown=e=>(X+=J[i=e.which&6]/9,Z+=J[i+2&6]/9);
w=j=c.width|=t?J=[
    b=C(T),
    ,
    a=S(T),
    ,
    -b,
    ,
    -a
]:X=Z=7
for(;j;){
    R=X-R*S(D=T+j/w-.5)&Z+R*C(D)
        ?R+.1
        :!x.fillRect(j--,540-1e3/R,2/R,w/R)
}
```

## Initialization
Let's look at that `w=j=c.width` structure first.


We'll get to `J` in a bit, but for now let's just say it's fine to redefine it even if `t==0`, so we'll move it out and use a `1` as a placeholder between `?` and `:`. 

```js
w=j=c.width|=t?1:X=Z=7
onmousemove=e=>T=e.x/90;
onkeydown=e=>(X+=J[i=e.which&6]/9,Z+=J[i+2&6]/9);
J=[
    b=C(T),
    ,
    a=S(T),
    ,
    -b,
    ,
    -a
]
for(;j;){
    R=X-R*S(D=T+j/w-.5)&Z+R*C(D)
        ?R+.1
        :!x.fillRect(j--,540-1e3/R,2/R,w/R)
}
```

Now we just have:
```js
w=j=c.width|=t?1:X=Z=7
```

I was honestly a bit confused by the order of operations here too.
Had to experiment a bit to determine that is is in fact equivalent to this:

```js
w=(j=(c.width|=(t?[]:(X=Z=7))))
```

I used a `[]` instead of `1` to represent `J`.
The parenthesis make the order of operations a bit more clear.
The first thing that happens is the ternary on `t`.
The second is the `c.width|=`.
If it's not clear, we can put pretty much anything right after `c.width|=` and it will do what it needs to do.

In the dweet, we effectively do `c.width|=7` if `t==0`, and `c.width|=J` if `t>0`.
How does it make sense to do a OR EQUAL operation between a number and an array?
No idea.

In the `t==0` case, `c.width` is set to `1920|[]`, which is 1920.
But this only happens for a single frame and is not noticable (the screen is black as `T` is `Math.tan` and not a number anyways).

In the `t>0` case, what we do is equivalent to `c.width = c.width |= 7`.
`c.width` is initially 1920, and doing this sets it to 1927, which is not a noticable difference.
Subsequent `c.width|=7` calls keeps it at 1927.

Because the value after `c.width|=` doesn't really matter as long as we keep it small, we can split this out a bit for clarity.

```js
if (t) {
} else {
    X=Z=7
}
w=(j=(c.width|=7))
```

That if else on `t` is critical.
Because `t` starts at 0 and only goes up, as set up by dwitter, we only have a single frame where `t==0`.
In that frame, we define `X` and `Z` to be `7` in just 5 characters.
`X` and `Z` are probably the best variable names in this entire thing, as they of course correspond to X and Z coordinates in a "3D" space.
We could choose `X` and `Z` to be different values, but this is more concise.

`7` was chosen because it is a single digit, and `[7,7]` works out to a nice "initial position" in the pattern.
Some other low values end up putting us "in a wall" as you'll see later.

For clarity, let's make some nicer variable names for this part.

```js
time = t
if (time === 0){
    zPos = 7;
    xPos = 7;
}
w=(j=(c.width|=7))
```

Now for the `w=j=...` line.
The first thing that happens is `c.width|=7` (or `J` in the actual dweet).
We can't do `c.width=`, as it would set the width to 7 and mess everything up.
But `c.width = c.width | 7` is fine.
Setting `c.width` is standard practice in dwitter to clear the screen.
Ex: https://www.dwitter.net/d/3760

We then set `j` to `c.width`, as well as `w`.
`w` is the width of the canvas, which is useful later.
If you look at the for loop, you'll notice that `j` is an indexing variable.
It is set to `w` initially and sometimes decrements, until `j` evaluates to false, or `j == 0`.
This then breaks the for loop.
So to make it more clear it is an index variable, we can move it into the for loop parenthesis, along with all the other changes described and better variable names.

```js
let time = t;
if (time === 0){
    zPos = 7;
    xPos = 7;
}
c.width = c.width | 7;
let canvasWidth = c.width;
onmousemove=e=>T=e.x/90;
onkeydown=e=>(xPos+=J[i=e.which&6]/9,zPos+=J[i+2&6]/9);
J=[
    b=C(T),
    ,
    a=S(T),
    ,
    -b,
    ,
    -a
]
for(let j = canvasWidth;j;){
    R=xPos-R*S(D=T+j/canvasWidth-.5)&zPos+R*C(D)
        ?R+.1
        :!x.fillRect(j--,540-1e3/R,2/R,canvasWidth/R)
}
```

## Mouse input
Alright now let's look at `onmousemove`.

```js
onmousemove=e=>T=e.x/90;
```

This handler just takes the x component of the mouse event, divides it by 90, and assigns that value to `T`.
`T` is used specifically because it is already defined in dwitter, as `T= Math.tan`.
By using it, we can avoid an extra `T=` and avoid undefined issues when we try to render. As you can see, `T` is used in the for loop.
While this does mean the screen is all black before you move the mouse, that was a tradeoff I chose to make the code fit.


This works a little bit differently from the original dweet, which does:

```js
R+=M-(M=e.x/30)
```

`R`, funny enough, is also predefined in dwitter, which is why we use it elsewhere.
I'm not entirely sure how the original works, but as it would seem to just do `R+=0` each time.
But it kinda "nudges" `R` (used in the same manner that I use `T`) based on the difference between this `e.x` and the previous `e.x`.

In my dweet this took up too much space so I just decided to divide `e.x` by 90, which doesn't nudge it all that smoothly, but still allows you to pan around 360 deg depending on mouse position.

We divide by 90 to slow the panning of the camera.
Otherwise we would go through a full rotation every 6 horizontal px which is very disorienting.
I considered doing just `e.x/9` to save an extra character, but that is still very jumpy.

With all that considered, let's give `T` and the first `e` proper names.

```js
onmousemove = (mouseEvent) => {
    angle = mouseEvent.x/90;
}
```

Right now this won't actually work as `angle` is NOT predefined in dwitter, so let's define it in the `time===0` block.
And set it to `Math.tan` for the hell of it.

```js
let time = t;
if (time === 0){
    zPos = 7;
    xPos = 7;
    angle = Math.tan;
}

c.width = c.width | 7;
let canvasWidth = c.width;

onmousemove = (mouseEvent) => {
    angle = mouseEvent.x/90;
}

onkeydown=e=>(xPos+=J[i=e.which&6]/9,zPos+=J[i+2&6]/9);
J=[
    b=C(angle),
    ,
    a=S(angle),
    ,
    -b,
    ,
    -a
]
for(let j = canvasWidth;j;){
    R=xPos-R*S(D=angle+j/canvasWidth-.5)&zPos+R*C(D)
        ?R+.1
        :!x.fillRect(j--,540-1e3/R,2/R,canvasWidth/R)
}
```

## Keyboard input
Alright now for `onkeydown` and `J`.
This is the key to WASD functionality.
In the dweet, `J` has "holes" in it that we can put some event handlers, and you'll see why these holes are here.

```js
onkeydown=e=>(xPos+=J[i=e.which&6]/9,zPos+=J[i+2&6]/9);
J=[
    b=C(angle),
    ,
    a=S(angle),
    ,
    -b,
    ,
    -a
]
```

A lot of credit to this dweet too: https://www.dwitter.net/d/29581 .
I took some inspiration from how they used `e.which` to map to a direction, and expanded on it a bit.

Now: we need to handle the WASD keys.
The `which` property, while deprecated, is the shortest way to turn these into numbers.
Great for dwitter code golfing hacks.
https://developer.mozilla.org/en-US/docs/Web/API/UIEvent/which

If you do `onkeydown=e=>console.log(e.which)`, you'll see that a,s,d, and w corresponds to
65, 83, 68, and 87.
The best part about these four numbers is that if you do `&6`, you get...

```js
e.which&6
```

0, 2, 4, and 6.
This `&6` was not super obvious, and I had to try a few different operations to get it to a nice orderly sequence.
Nice quirk of the alphabet I guess.
This sequence has the great property that each number is evenly spaced, you'll see why in a bit.
In the dweet mentioned above, lewdev used `e.which%32%17`, which is similar but unfortunately won't fit.

| Key                   |   a    |   s    |   d    |   w    |
|:--------------------:|:------:|:------:|:------:|:------:|
| `e.which`            |   65   |   83   |   68   |   87   |
| Binary `e.which`   |`1000001`|`1010011`|`1000100`|`1010111`|
|  Binary 6       |      `0000110`|      `0000110`|   `0000110`|      `0000110`|
| Binary `e.which & 6` |`0000000`|`0000010`|`0000100`|`0000110`|
| Final Result         |   0    |   2    |   4    |   6    |


Now let's talk about the linear algebra side of this.
If we want to move in a 2d space, which is what this really is, while also being able to pan around, it's not as simple as `X+=1,Z+=0` for up.
We also have a direction we're facing, which we get from the `mouseEvent.x`

If we want to move "forwards" with `w`, we move X some amount, and Z some amount.
Same for A, S, and D.
If we move in the same direction as the angle we're facing (`angle`), we need to move X in `some amount * cos(angle)`, and Z in `some amount * SIN(angle)`.
If we want to move backwards, for S, we need to move X `some amount * -COS(angle)`, and Z `some amount * -SIN(angle)`.

"some amount" is `1/9`, as you might be able to see in the `onkeydown` function.
This is the smallest value I could use, as `1/10` would require additional 2 bytes (one for X and one for Z).

If we want to move LEFT, we need to move X `1/9 * -SIN(angle)` and move Z `1/9 * COS(angle)`.
If we want to move RIGHT, we need to move X `1/9 * SIN(angle)` and move Z `1/9 * -COS(angle)`.

Now let's just summarize how we need to update X & Z for keys `a,s,d,w` (in that order because they map to `0,2,4,6`).
Ignoring the `1/9` for now.

|         |   a   |   s   |   d   |   w   |
|---------|-------|-------|-------|-------|
| **X**   | +SIN(angle) | -COS(angle) | -SIN(angle) | +COS(angle) |
| **Z**   | -COS(angle) | -SIN(angle) | +COS(angle) | +SIN(angle) |
| `e.which&6`         |   0    |   2    |   4    |   6    |

Great, now let's put them into an X array and a Z array.
And add a hole between each so we can simply do `XArray[e.which&6]` to access.

```js
XDelta = [+SIN(angle),, -COS(angle),, -SIN(angle),, +COS(angle)]
ZDelta = [-COS(angle),, -SIN(angle),, +COS(angle),, +SIN(angle)]
```

Notice anything?
The same values of `XDelta` appear in `ZDelta`, but "rotated" -2.
So we don't even need two separate arrays, we can use the same array!
For X, we'll do `array[e.which&6]`, and for Z we'll do `array[e.which-2&6]`.

To save a bit more space, we can assign `i=e.which&6` when we get X and reuse it when we get Z, with `i-2&6`.
Not only does the order of operations work nicely here with `&6`, the `&` operator will also convert negative numbers to positive numbers.
This gives it an advantage over using `%` for array access.

I also considered removing the gaps and doing something like `array[(e.which&6)/2]`, but that ended up longer so kept the gaps.
In the final dweet, we could fit the event handler in the gaps no problem.

```js
J=[b=C(T),,a=S(T),,-b,,-a]
```

Now you might notice in the dweet the actual array is a bit different, and we do `i+2&6` for Z instead of `i-2&6`.
This is where it gets confusing for me too.
Hell, Z and X might need to be swapped for all I know.
And angle and left and right might also be swapped.
And to be honest, there's some linear algebra here that I don't fully understand.
I had to muddle with it, swapping order and changing signs to get it to work. 
The mouse handler was also `e=>T=e.x/-90` at some point, and I somehow figured out a way to remove the negative sign.
But we still use the same general idea with "rotating through an array".

Another reason for all this rearranging is to ensure that the positives cos and sin appeared before the negatives in this array.
Otherwise we'd have to do something like `[a=-Sin(angle),..., -a]`, which is longer than `[a=Sin(angle),...,-a]`.


Dwitter is nice in that `C` and `S` are predefined as `Math.cos` and `Math.sin`, saving a lot of chars here.
But we can give it better variable names now and spacing.

```js
let deltaArray = [cosAngle = Math.cos(angle), , sinAngle = Math.sin(angle), , -cosAngle, , -sinAngle];
```

Now let's look at the keyhandler event again.

```js
onkeydown=e=>(X+=J[i=e.which&6]/9,Z+=J[i+2&6]/9);
```

Why `onkeydown` instead of `onkeyup`?
`onkeyup` is shorter, but if you hold a key, it only fires once when you let release the key.
`onkeydown` fires continuously while you hold it, which is exactly what we want here.

We can see the two array accesses, with an offset for Z.
Note that the "zindex" is equal to `(e.which&6)+2&6`, which works out to be the same as `e.which+2&6`.
With this in mind let's format it a bit nicer.

```js
onkeydown = (keyEvent) => {
    let keyCode = keyEvent.which;
    let xDeltaIndex = keyCode & 6;
    let zDeltaIndex = keyCode + 2 & 6;
    let deltaScale = 1 / 9;
    
    xPos += deltaArray[xDeltaIndex] * deltaScale;
    zPos += deltaArray[zDeltaIndex] * deltaScale;
};
```

## Ray Angle
Now let's move on to the body of the `for` loop.

```
R=xPos-R*S(D=angle+j/canvasWidth-.5)&zPos+R*C(D)
    ?R+.1
    :!x.fillRect(j--,540-1e3/R,2/R,canvasWidth/R)
```

This `R` is very similar to what `d` was in the original 23034 dweet:

```js
A=j/w*d-d/2

if((X+A*b-d*a|Z-A*a-d*b)%9>2){
}else{
    x.fillRect(j--,540-1e3/d,1-1/d,2e3/d);
    d=(1-1/d/d)/2e4;
    X-=d*a;
    Z-=d*b;
}
```

It's like "ray tracing depth".
It starts at a low value, increments until a certain condition is reached, then draws on the screen.
Depending on the specific condition, you get different patterns and different "walls" in the final scene.

To create these rays, the original dweet first offset the ray a bit to the left or right of the position, then it marched forward in the exact angle that the "player" was facing.
As a result it created a orthographic projection.

```js
X+(A=j/w*d-d/2)*b-d*a   // ray x
Z-A*a-d*b               // ray z
```

Unfortunately I couldn't keep this as it required too many chars.
Instead I also used ray marching, but each ray started at the player's position `(xPos, zPos)`.
Then marched in a different direction depending on the x position on the screen.
So we have a perspective projection. 
The look is different, but pretty close.

```js
X-R*S(D=T+j/w-.5)   // ray x
Z+R*C(D)            // ray z
```

Now let's talk about how we march exactly, for which we'll need to define an angle to march in.
This specific angle used here is:

```js
D = angle + j/canvasWidth -.5
```

`angle` is the angle the player is facing.
`j/canvasWidth` represents what "width fraction" of the screen we are on.
We start at `canvasWidth`, and go down to 0. Thus `j/canvasWidth` goes from 1 to 0.
Without the `-.5`, this means `D` will vary from `angle + 1` down to `angle`.
This is off-centered, so we subtract `-.5` and now `D` will vary from `angle+.5` down to `angle-.5`.
This gives us a nice 1 radian field of view, about 57 degrees.
Anything else would require additional chars.

You might notice there is no up/down or y coordinates.
That is because we are really moving in a 2d space that has a few effects to make it look 3d.
So we only iterate on the canvas x axis.

Now that we have `D`, our ray angle corresponding to a direction to march in, how will do march?

From the position `(X,Z)`, we will want to get to increment X with something times `Cos(D)`, and Z with something times `Sin(Z)`.
This something is `R` in this case, which allows for us to move some depth away from `(X,Z)`.
In the actual dweet we do:

```js
X - R*S(D)
Z + R*C(D)
```
Idk why `-Sin` and `Cos` work, but they do.

## Pattern Generation

Now we can't just march forever.
Once we have the X position of the ray and the Z position of the ray, we do an `&` operation.
In the original dweet, it was

```js
(rayX|rayZ)%9>2
```

This made for a nicer pattern but I didn't have room.
Just a simple `&` operation is good enough here to render some simple patterns.
```js
rayX&rayZ
```

With all this, we can clean up the for loop body.
We can also call `j` something like `displayX`.

```js
let rayAngle = angle + displayX / canvasWidth - 0.5;
let rayX = xPos - R * Math.sin(rayAngle);
let rayZ = zPos + R * Math.cos(rayAngle);
let emptySpace = rayX & rayZ
```


By empty space here I mean "not a wall".

## Ray Marching

Now for the `R=` part.
```js
R=emptySpace
?R+.1
:!x.fillRect(displayX--,540-1e3/R,2/R,canvasWidth/R)
```
Similar to `T`, `R` is predefined by dwitter as an RGB function.
This is great, but we don't need color here, so we used `R` for this "ray depth".
This allows us to skip `R=` while avoiding errors when using `R` in `fillRect`.

Because `R` is previously set to a function, we cannot do `R += _`.
So we do `R=_`.
In the case that we hit "empty space", we simply do `R = R + .1`.
This will advance the depth by `.1` units.

```js
?R+.1
```

But wait, what if `R` is still the RGB function?
How could we increment a function?
Well, if `R` is a function, then `rayX` and `rayZ` will evaluate to `NaN`.
That means `emptySpace` will be `0`, which will set `R` to `!x.fillRect(...)`.

```js
:!x.fillRect(...)
```

That evaluates to `true`, allowing us to use `R` on the next iteration as if it were equal to `1` (because `true+.1 = 1.1`).
This does mean that we march starting from 1 "unit" away from the player position, but we don't have any chars to spare.

The `!x.fillRect(displayX--,540-1e3/R,2/R,canvasWidth/R)` will only trigger once we hit a wall, meaning we only reset `R` to 1 when we hit a wall.

## Rendering

That brings us to the final part:

```js
x.fillRect(displayX--,540-1e3/R,2/R,canvasWidth/R)
```

`x` is of course the context, a shorthand from dwitter.
`fillRect` takes 4 parameters: x position of the top left corner, y position of the top left corner, width, and height.

### X position of the top left corner
```js
displayX--
```

We already know `displayX` goes from 1927 down to 0.
So this directly corresponds to the position on the screen itself, no tricks here.

We only decrement `j` when we hit a wall.
So the for loop can loop many times without decrementing `j` as it marches the ray.

### Y position of the top left corner and Height
```js
540-1e3/R
```
```js
canvasWidth/R
```
This is where the 3D effect comes from.
While not actually 3d, we draw the rectangles in such a way that closer "walls" appear higher and further walls appear shorter.
To see exactly how, look at the height of this rectangle.
It is `canvasWidth/R`.
If you add the height to the y position, you get `540-1e3/R+canvasWidth/R`, which is `540-1000/R+1927/R`, which is `540+927/R`.
So the rectangle goes from `540-1e3/R` to `540-927/R`.

`540` is of course `1080/2`, and `1080` is the default height.
So it is a rectangle of height `1927/R`, roughly centered on `540`, the vertical middle.
If ray depth is large (far), the rectangle will be shorter.
If the ray depth is small (near), the rectangle will be taller.

In the actual dweet, height is `w/R`.
We already defined `w = canvasWidth` so it's cheaper to use `w` instead of a number like `2e3`.

### Width
```js
2/R
```
This might be confusing, as `R` starts at 1 and increments by `+.1`.
So width can have a max value of 2, and then keep going down, into values less than 1.
We can't draw a rectangle with a width between 1 and 0, but what this will do instead is draw a rectangle of width 1, but with reduced opacity.
So `2/R` is effectively the opacity of the rectangle.

Because the default `fillStyle` is black and we're drawing on a white background, this results in further walls (large `R`) being faint white, and closer walls (small `R`) being dark.
I chose 2 instead of 1 just to make it a bit more opaque.
3 doesn't look bad either.

In the original, this was `1-1/d`.
```js
...,1-1/d,...
```

This meant that closer walls would appear brighter, and further walls would appear darker.
While a cool effect, unfortunately I could not spare any chars and had to flip this.
We now have a fog effect, with further walls fading in the distance and closer walls very dark.
I've tried `c.style.filter='invert()'`, and it does look pretty sick, but again we can spare no characters.


Cleaning up the for loop body more:

```js
let rayAngle = angle + displayX / canvasWidth - 0.5;
let rayX = xPos - rayDepth * Math.sin(rayAngle);
let rayZ = zPos + rayDepth * Math.cos(rayAngle);
let emptySpace = rayX & rayZ

if (emptySpace){
    rayDepth = rayDepth + .1
} else {
    let rectX = displayX--;
    let rectY = 540 - 1000 / rayDepth;
    let rectOpacity = 2 / rayDepth;
    let rectHeight = canvasWidth / rayDepth;
    x.fillRect(rectX, rectY, rectOpacity, rectHeight);
    rayDepth = true;
}
```


## 
And finally putting everything we have together, renaming dwitter shims, and initializing `rayDepth` to `R` to match dwitter.
This is over 1100 characters, which is a bit outside dwitter boundaries.

```js
let canvas = c;
let context = x;
let time = t;

if (time === 0){
    zPos = 7;
    xPos = 7;
    angle = Math.tan;
    rayDepth = R;
}

canvas.width = canvas.width | 7;
let canvasWidth = canvas.width;

onmousemove = (mouseEvent) => {
    angle = mouseEvent.x/90;
};

let deltaArray = [cosAngle = Math.cos(angle), , sinAngle = Math.sin(angle), , -cosAngle, , -sinAngle];

onkeydown = (keyEvent) => {
    let keyCode = keyEvent.which;
    let xDeltaIndex = keyCode & 6;
    let zDeltaIndex = keyCode + 2 & 6;
    let deltaScale = 1 / 9;

    xPos += deltaArray[xDeltaIndex] * deltaScale;
    zPos += deltaArray[zDeltaIndex] * deltaScale;
};

for (let displayX = canvasWidth; displayX; ) {
    let rayAngle = angle + displayX / canvasWidth - 0.5;
    let rayX = xPos - rayDepth * Math.sin(rayAngle);
    let rayZ = zPos + rayDepth * Math.cos(rayAngle);
    let emptySpace = rayX & rayZ

    if (emptySpace) {
        rayDepth = rayDepth + .1
    } else {
        let rectX = displayX--;
        let rectY = 540 - 1000 / rayDepth;
        let rectOpacity = 2 / rayDepth;
        let rectHeight = canvasWidth / rayDepth;
        context.fillRect(rectX, rectY, rectOpacity, rectHeight);
        rayDepth = true;
    }
}
```

## Golfed version

Everything above describes dweet 34522 as it was posted.
This section describes a later pass over it that first shortens the code and then spends the freed characters.

The current version is `land.js`: 187 characters, packed into 137, with walls at `(X|Z)%9<3` and collision.
It is explained under [Landing on the probed point](#landing-on-the-probed-point), and `film/` holds an explainer film of it.

### The squeeze

```js
eval(unescape(escape`𩡯𬠨𭰽𪠽𨰮𭱩𩁴𪁼👴🱯𫡫𩑹𩁯𭱮👥🐾𚁘𚰽𠰨𪐽𥀫𚁥𛡷𪁩𨱨𙠶𚐪𝐮𝐩𛰹𛁚𚰽𤰨𪐩𛰹𚐺𦀽𦠽𝰻𪠻𤠽𦀭𤠪𤰨𡀽𥀫𪠯𭰭𛠵𚐦𦠫𤠪𠰨𡀩🱒𚰮𜐺𘑸𛡦𪑬𫁒𩑣𭀨𪠭𛐬𝐴𜀭𜑥𜰯𤠬𜠯𤠬𭰯𤠩𚑯𫡭𫱵𬱥𫑯𭡥👥🐾𥀽𩐮𮀯𞐰`.replace(/u../g,'')))
```
```js
for(w=j=c.width|=t?onkeydown=e=>(X+=C(i=T+(e.which&6)*5.5)/9,Z+=S(i)/9):X=Z=7;j;R=X-R*S(D=T+j/w-.5)&Z+R*C(D)?R+.1:!x.fillRect(j--,540-1e3/R,2/R,w/R))onmousemove=e=>T=e.x/90
```

This is 172 characters, which packs to 129 of the 140, and it plays the same as 34522.
All 22 characters come out of the `J` array.

The four keys map to `e.which&6` values of 0, 2, 4 and 6 for a, s, d and w, and each step of 2 is a quarter turn of the movement direction.
A direction that turns in even steps is an angle, so the key can be turned into an angle and fed to `C` and `S` directly.

```js
onkeydown=e=>(X+=C(i=T+(e.which&6)*5.5)/9,Z+=S(i)/9)
```

A quarter turn per step of 2 would be `(e.which&6)*-.785`, which is pi/4 going backwards.
Going backwards an eighth of a turn is the same as going forwards seven eighths, and seven eighths of a turn is 5.4978, so `5.5` does the job in three characters.

| Key | `e.which&6` | `(e.which&6)*5.5` | Minus whole turns | Movement |
|:---:|:---:|:---:|:---:|:---:|
| a | 0 | 0 | 0 | `(C(T), S(T))` |
| s | 2 | 11 | 4.717, three quarters of a turn | `(S(T), -C(T))` |
| d | 4 | 22 | 3.150, half a turn | `(-C(T), -S(T))` |
| w | 6 | 33 | 1.584, a quarter turn | `(-S(T), C(T))` |

Those are the same four vectors the `J` array held.
The rounding in `5.5` puts w off by 0.76 degrees, d by 0.5 and s by 0.25, which is 0.013 units of drift per unit walked.
`.785` is exact to 0.14 degrees and costs one more character.

With the array gone, the handler itself takes its place after the `?`.
`c.width|=` is then handed a function, which counts as 0, so the width stays as it is.

### What the freed characters bought

```js
eval(unescape(escape`𩡯𬠨𭰽𪠽𨰮𭱩𩁴𪁼👴🱯𫡫𩑹𩁯𭱮👥🐾𚁘𚰽𠰨𪐽𥀫𚁥𛡷𪁩𨱨𙠶𚐪𝐮𝐩𛰹𛁚𚰽𤰨𪐩𛰹𚐺𦀽𦠽𥀽𜐰𞱪𞱒🐨𠐽𦀭𤠪𤰨𡀽𥀫𪠯𭰭𛠵𚐩𙠨𠠽𦠫𤠪𠰨𡀩𚐦𜐵🱒𚰮𜐺𘑸𛡦𪑬𫁒𩑣𭀨𪠭𛐬𝐴𜀭𜑥𜰯𤠬𚁁𚱂𙠱𯀲𚐯𤠬𭰯𤠩𚑯𫡭𫱵𬱥𫑯𭡥👥🐾𥀽𩐮𮀯𞐰`.replace(/u../g,'')))
```
```js
for(w=j=c.width|=t?onkeydown=e=>(X+=C(i=T+(e.which&6)*5.5)/9,Z+=S(i)/9):X=Z=T=10;j;R=(A=X-R*S(D=T+j/w-.5))&(B=Z+R*C(D))&15?R+.1:!x.fillRect(j--,540-1e3/R,(A+B&1|2)/R,w/R))onmousemove=e=>T=e.x/90
```

This is 194 characters again, packed to exactly 140.

```js
for(
        w=j=c.width|=t?onkeydown=e=>(X+=C(i=T+(e.which&6)*5.5)/9,Z+=S(i)/9):X=Z=T=10;
        j;
        R=(A=X-R*S(D=T+j/w-.5))&(B=Z+R*C(D))&15
            ?R+.1
            :!x.fillRect(j--,540-1e3/R,(A+B&1|2)/R,w/R)){
    onmousemove=e=>T=e.x/90
}
```

#### It draws before the mouse moves: `X=Z=T=10`

34522 starts with `T` still being `Math.tan`, so the screen is black until the first mouse move.
Setting `T` in the first frame gives the dweet a picture from the start, which is what the feed on dwitter shows.
Sharing one value between the position and the angle is the cheapest way to set all three.
Of the values tried, 10 gives the best opening view: a corridor running off into the distance with a near wall on the left.
The first frame now does `c.width|=10`, so the canvas is 1930 wide where it was 1927.

#### The map repeats, so every ray ends: `&15`

In 34522 a cell is open when `X&Z` is anything other than 0.
Two negative numbers always share their sign bit, so the whole corner of the map where both coordinates are negative is open.
A ray sent into that corner never meets a wall, and `R` grows by `.1` forever.
Facing that corner from the start and holding w for 100 key repeats, about four seconds, freezes the tab.
`corner.txt` in `scenarios` walks that path, and `shoot.mjs` reports the frame that never returns.

`&15` keeps only the low four bits of the AND, so the map is the same 16 by 16 tile repeated in every direction.
Inside the first tile the walls are exactly where they were.
Every ray now meets a wall within about 12 units, wherever the player is, and the corner that used to be empty has walls to look at.
The trade is deliberate: beyond 16 units the old map kept growing into larger and emptier triangles, and the new one repeats.

#### Panelled walls: `(A+B&1|2)/R`

A flat grey wall gives no clue of movement along it.
`A` and `B` keep the point where the ray met the wall.
Along one face of a wall one of them stays put while the other runs, so `A+B&1` flips once per unit along the face.
`|2` turns that into 2 or 3, which replaces the fixed `2` in the opacity.
The walls come out as panels one unit wide in two shades, and walking or strafing slides them past.

### Ideas that were tried and left out

- **Collision with walls.**
  It fits in about 15 characters as `(a=X+..)&(b=Z+..)&&(X=a,Z=b)`.
  The open cells of this map are the holes of a Sierpinski triangle, and each hole is sealed off from the others, so the player would be shut in one small room.
  Walking through walls is the only way to see the map.
- **Looking up and down**, by letting `e.y` replace the `540`.
  `e.y` is measured in screen pixels and the canvas is 1080 tall whatever size it is shown at, so the horizon would sit in a different place in the feed and in fullscreen.
- **A floor.**
  It takes a second `fillRect` per column, about 27 characters, and 16 were free.
- **Marching in steps that grow with distance**, `R/.98` in place of `R+.1`.
  Near walls come out smoother, and the frame takes twice as long.
- **Correcting the fisheye**, `1e3/(R*=C(D-T))`.
  With steps of `.1` each band of equal depth turns into a slanted segment, which looks worse than the flat bands.
- **Gliding movement**, with a velocity that decays every frame.
  It came out 10 characters too long.
- **One multiplier for the key**, as in `T+e.which*k`.
  The four key codes cannot be put a quarter turn apart by any single multiplier.

### Landing on the probed point

`collide.js` is the dweet with walls at `(X|Z)%9<3` and a collision test: `W(D)` probes the point one unit ahead, and the player then steps a ninth of a unit.
The probe is one point, so a walk that passes a wall corner diagonally steps into the wall cell while the probe already sits in the open cell behind it.
`scenarios/diagonal.txt` walks from (29.9, 7.4) toward (30.5, 11.5) and ends at (29.99, 8.06), inside the wall cell (29, 8).
A seeded run of 7 million steps put `collide.js` inside a wall 15240 times.

```js
eval(unescape(escape`𩡯𬠨𭰽𪠽𨰮𭱩𩁴𪁼👴🱯𫡫𩑹𩁯𭱮👥🐾𥰨𚁥𛡷𪁩𨱨𯀵𝰩𚠵𜠷𚐦𙠨𦀽𠐬𦠽𠠩𞡘👚👔🐷𛁗👄🐾𚀨𠐽𦀭𤠪𤰨𡀫👔𚐩𯀨𠠽𦠫𤠪𠰨𡀩𚐩𙐹🠲𞱪𞱒👗𚁪𛱷𚐿𤠫𛠱𞠡𮀮𩡩𫁬𤡥𨱴𚁪𛐭𛀵𝀰𛐱𩐳𛱒𛀲𛱒𛁷𛱒𚐯𞐩𫱮𫑯𭑳𩑭𫱶𩐽𩐽🡔👥𛡸𛰹𜀠`.replace(/u../g,'')))
```
```js
for(w=j=c.width|=t?onkeydown=e=>W((e.which|57)*527)&&(X=A,Z=B):X=Z=T=7,W=D=>((A=X-R*S(D+=T))|(B=Z+R*C(D)))%9>2;j;R=W(j/w)?R+.1:!x.fillRect(j--,540-1e3/R,2/R,w/R)/9)onmousemove=e=>T=e.x/90
```

This is 187 characters, 5 fewer than `collide.js`, and the player steps onto the very point that was tested.

- `W` keeps the tested point in `A` and `B`, and the key handler takes it with `X=A,Z=B`.
  A step can only end on a point that passed the wall test, so the same 7 million steps end inside a wall 0 times.
- `W` adds `T` itself with `D+=T`, so the two callers pass `j/w` and the key angle bare.
- Every column ends with `R=!x.fillRect(...)/9`, which leaves `R` at a ninth.
  That ninth is the length of a step, and it is also where the next ray starts.
- Rays that start a ninth of a unit out draw a wall the player is leaning on.
  Rays that start a whole unit out begin behind a corner the player hugs and look straight through it, which `scenarios/hug.txt` shows.
- The nine extra samples on every ray cost time: 19 ms a frame becomes 25 at the start, and 37 becomes 46 in the longest view.

#### Panels on half the walls: `(A&1|2)/R`

```js
eval(unescape(escape`𩡯𬠨𭰽𪠽𨰮𭱩𩁴𪁼👴🱯𫡫𩑹𩁯𭱮👥🐾𥰨𚁥𛡷𪁩𨱨𯀵𝰩𚠵𜠷𚐦𙠨𦀽𠐬𦠽𠠩𞡘👚👔🐷𛁗👄🐾𚀨𠐽𦀭𤠪𤰨𡀫👔𚐩𯀨𠠽𦠫𤠪𠰨𡀩𚐩𙐹🠲𞱪𞱒👗𚁪𛱷𚐿𤠫𛠱𞠡𮀮𩡩𫁬𤡥𨱴𚁪𛐭𛀵𝀰𛐱𩐳𛱒𛀨𠐦𜑼𜠩𛱒𛁷𛱒𚐯𞐩𫱮𫑯𭑳𩑭𫱶𩐽𩐽🡔👥𛡸𛰹𜀠`.replace(/u../g,'')))
```
```js
for(w=j=c.width|=t?onkeydown=e=>W((e.which|57)*527)&&(X=A,Z=B):X=Z=T=7,W=D=>((A=X-R*S(D+=T))|(B=Z+R*C(D)))%9>2;j;R=W(j/w)?R+.1:!x.fillRect(j--,540-1e3/R,(A&1|2)/R,w/R)/9)onmousemove=e=>T=e.x/90
```

This is 193 characters, packed to exactly 140.
`A` is already the hit point, so the panels cost 6 characters where they used to cost 16.
A face that runs along X changes shade once per unit, and a face that runs along Z keeps one shade, which differs from the face on the other side of the wall.
The full pattern `(A+B&1|2)/R` is 195 characters, one too many.

#### Turning at a wall: `T+=.1`

```js
eval(unescape(escape`𩡯𬠨𭰽𪠽𨰮𭱩𩁴𪁼👴🱯𫡫𩑹𩁯𭱮👥🐾𥰨𚁥𛡷𪁩𨱨𯀵𝰩𚠵𜠷𚐿𚁘👁𛁚👂𚐺𥀫🐮𜐺𦀽𦠽𥀽𝰬𥰽𡀽🠨𚁁👘𛑒𚡓𚁄𚰽𥀩𚑼𚁂👚𚱒𚡃𚁄𚐩𚐥𞐾𜠻𪠻𤠽𥰨𪠯𭰩🱒𚰮𜐺𘑸𛡦𪑬𫁒𩑣𭀨𪠭𛐬𝐴𜀭𜑥𜰯𤠬𜠯𤠬𭰯𤠩𛰹𚑯𫡭𫱵𬱥𫑯𭡥👥🐾𥀽𩐮𮀯𞐰`.replace(/u../g,'')))
```
```js
for(w=j=c.width|=t?onkeydown=e=>W((e.which|57)*527)?(X=A,Z=B):T+=.1:X=Z=T=7,W=D=>((A=X-R*S(D+=T))|(B=Z+R*C(D)))%9>2;j;R=W(j/w)?R+.1:!x.fillRect(j--,540-1e3/R,2/R,w/R)/9)onmousemove=e=>T=e.x/90
```

This is 192 characters.
A blocked step turns the player a tenth of a radian, so holding a key against a wall steers along it.
`scenarios/graze.txt` meets the wall at Z = -1 at a shallow angle: with the wall on the left the player slides from X = 5.2 to X = 8.9 and stays between Z = -.96 and -.99.
With the wall on the right the turn goes the long way round, 29 presses on the spot, and the player walks back the way it came.
The next mouse move sets `T` again and the turn is lost.

#### Left out

- **Sliding by testing the X and the Z move apart** is 224 characters, 30 too many.
- **Rotating the step until it is open**, `for(D=...;!W(D);D+=.1);`, is 202 characters, 8 too many.
- **Keeping the rays at one unit** with `W(...,R=.1)` is 190 characters and costs no frame time, and it looks through the corners the player hugs.
- **Ray steps that grow with distance**, `R/.9` in place of `R+.1`, halve the frame time and turn every wall into a few broad blocks.
- **A shorter key formula** of the forms `k%e.which`, `k/e.which`, `e.which**k` and `e.which%k` with up to six characters in `k`: none puts the four keys a quarter turn apart.

### Tools

```
node pack.mjs pack dweet.js
node pack.mjs readme
node shoot.mjs scratch/shots scenarios/tour.txt original.js dweet.js
node shoot.mjs scratch/shots scenarios/corner.txt original.js dweet.js
node shoot.mjs scratch/shots scenarios/diagonal.txt collide.js land.js
node walks.mjs 3000 1
```

`pack.mjs` packs a source file and prints the measured length, counted in code points as dwitter counts them.
`pack.mjs readme` checks that every packed dweet in this file fits in 140 and unpacks to the source printed under it.
`harness.html` runs a dweet the way dwitter does: in a frame of its own, with `c`, `x`, `S`, `C`, `T`, `R` and `u(t)` called once per frame.
`shoot.mjs` drives that page in headless Chrome with real mouse and key events, writes a picture at every `shot`, and compares each source's pictures with the first source's.
A `walk` step presses a key many times and counts the presses that end in a wall cell of the collide map, and a `place` step puts the player at a given spot.
`walks.mjs` runs the key handlers of `collide.js` and `land.js` on seeded walks and counts the steps that end inside a wall.
Opening `harness.html?code=...` in a browser plays a dweet live.
