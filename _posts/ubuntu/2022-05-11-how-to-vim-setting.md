---
title: vim 띄어쓰기 설정 방법
permalink: /008_ubuntu/007-how-to-vim-setting.html
description: vim 패키지 설치 방법과 띄어쓰기 설정 방법
category: ubuntu
image: /assets/images/ubuntu/logo.png
---
Ubuntu Linux를 처음 설치하면 기본적으로 vi 에디터를 사용할 수 있다. 
리눅스를 오랫동안 사용해 온 필자에게도 vi 사용은 제법 불편하다.


특히, 키보드의 방향키가 제대로 동작하지 않는다. 
그 이유는 기본적인 vi의 경우 방향키 대신에 'h', 'j', 'k', 'l' 등의 키로
커서를 이동하도록 되어 있기 때문이다.


vi 방향키


- 'h' : 왼쪽으로 이동
- 'j' : 아래로 이동
- 'k' : 위로 이동
- 'l' : 오른쪽으로 이동


vim 패키지를 설치하면 방향키를 사용할 수 있기 때문에 
꼭 vim 패키지를 설치하시기를 강력하게 추천한다. 


<code>$ sudo apt-get install vim</code>


vim 패키지를 설치한 이후에 <code>vi</code> 편집기를 열면 
키보드의 방향키가 정상적으로 잘 인식되는 것을 알 수 있다. 


코딩 컨벤션과 띄어쓰기
---


SW 개발자나 FW 개발자에게 띄어쓰기는 아주 중요하다. 
하나의 프로젝트를 여러 사람들이 동시에 협업하다 보면, 
사람마다 코딩 스타일이 다르기 때문에 상당히 성가신 경우가 많다. 


예를 들면, C 언어에서 중괄호를 어떻게 사용할 것인가부터 시작해서, 
탭(Tab)을 허용할 것인지, 탭을 허용한다면 공백을 몇 개로 할 것인지 등 
개발자마다 선호하는 스타일이 다르기 때문에 
코딩 컨벤션이라는 것을 만들어서 비슷한 형식으로 코딩하도록 
유도하는 회사들도 있다. 


특히 파이썬 언어의 경우 공백 자체가 문법의 일부이고, 
이 부분을 상당히 민감하게 체크하기 때문에 
더욱 더 공백(indent)이 중요하다고 할 수 있다. 


파이썬 vim 띄어쓰기 설정 방법에 대해서 관심이 있다면, 
[파이썬 vim 띄어쓰기 설정 방법](https://boyinblue.github.io/004_python/004-python-vim-setting.html) 글을 참조하시기 바란다. 


vim 띄어쓰기 설정을 통해서 아래의 설정들이 가능하다.


- 탭을 허용할 것인가?
- 탭을 허용한다면 몇 글자를 띄울 것인가? 
- 탭을 공백으로 변환한다면 공백 몇 개로 할 것인가? 


위와 같은 설정은 vim 실행 중에 명령을 통해서도 가능하고, 
설정 파일에 담으면 vim을 실행할 때마다 자동으로 설정되도록 할 수도 있다. 
또한, 언어에 따라서 다르게 설정할 수도 있다.


vim 설정 파일 예시
---


선호하는 편집기로 <code>~/.vimrc</code> 파일을 편집한다. 


```bash
$ vi ~/.vimrc
```


```
syntax on
filetype indent plugin on
set tabstop=4
set expandtab!
set softtabstop=4
set nu

let g:python_recommended_style=0
```


위의 설정은 필자가 선호하는 vim 설정이다. 
그런데 다소 이해가 되지 않는 부분이 있을 것이다. 


파이썬에서는 <code>Tab</code>을 <code>Space</code>로 
변경해주는 것이 핵심이라고 하면서 
<code>set expandtab!</code> 설정을 통해서 
오히려 탭을 스페이스로 바꿔주지 않도록 하고 있다. 


필자는 기본적으로 C 언어 작업과 파이썬을 병행한다. 
또한 C 언어로 코딩할 때 탭은 4칸을 선호한다. 


따라서 필자가 C 언어로 코딩할 때는 탭을 그대로 사용 가능하고, 
탭은 공백 4칸으로 설정된다. 


반면, 파이썬으로 코딩할 때는 아래 구문에 의해서 
탭이 자동으로 스페이스로 변환된다.


<code>let g:python_recommended_style=0</code>


위의 코드 이전에 설정한 값들이 
<code>let g:python_recommended_style=0</code> 설정에 의해서 
overwrite될 수 있음을 유의한다. 


예를 들면, <code>set expandtab!</code>과 같은 설정은 
python 스크립트 편집 시에는 전혀 적용되지 않는다는 것이다. 


python syntax 파일 다운로드 방법
---


python syntax 파일은 아래 위치에서 다운로드할 수 있다. 


[https://www.vim.org/scripts/script.php?script_id=790](https://www.vim.org/scripts/script.php?script_id=790)


python.vim 파일은 <code>~/.vim/syntax</code> 경로에 저장하면 된다. 


위의 페이지에 접속하는 게 번거롭다면 아래 링크에서 다운로드하면 된다.


[python.vim](/test/python/python.vim)


아래의 명령으로 한 번에 다운로드가 가능하다.


```bash
$ mkdir -p ~/.vim/syntax
$ wget -O ~/.vim/syntax/syntax.vim https://boyinblue.github.io/004_python/python.vim
```


결론
---


파이썬은 띄어쓰기에 아주 민감한 언어이다. 
그 이유는 파이썬에서의 띄어쓰기는 문법의 일부이기 때문이다. 


vim에서 파이썬 스크립트를 편리하게 편집하기 위한 
설정 방법에 대해서도 언급하였다. 
