let quill;
(function () {
    "use strict";

    const toolbarOptions = [
          ['bold', 'italic', 'underline', 'strike'],
          ['link'],

          [{ 'header': 1 }, { 'header': 2 }],
          [{ 'list': 'ordered'}, { 'list': 'bullet' }, { 'list': 'check' }],

          [{ 'size': ['small', false, 'large', 'huge'] }],
          [{ 'header': [1, 2, 3, 4, 5, 6, false] }],

          [{ 'font': [] }],

          ['clean']
    ];

    quill = new Quill('#editor', {
        modules: {
            toolbar: toolbarOptions
        },
        theme: 'snow'
    });

    quill.setContents(data);

    function validateBoardForm(form) {
        var title = form.title.value.trim();

        if (!title) {
            alert("제목을 입력하세요.");
            form.title.focus();
            return false;
        }
        if (title.length > 35) {
            alert("제목은 " + 35 + "자 이내로 입력하세요.");
            form.title.focus();
            return false;
        }
        if (quill.getContents().ops[0].insert == '\n') {
            alert("내용을 입력하세요.");
            return false;
        }

        return true;
    }

    var boardForm = document.getElementById("board-form");
    if (boardForm) {
        boardForm.addEventListener("formdata", function (e) {
            e.formData.set('contents', JSON.stringify(quill.getContents().ops));
        });
        boardForm.addEventListener("submit", function (e) {
            if (!validateBoardForm(boardForm)) {
                e.preventDefault();
            }
        });
    }

})();








/*
function csrfHeader() {
    const token = document.querySelector('meta[name="_csrf"]').content;
    const headerName = document.querySelector('meta[name="_csrf_header"]').content;
    const headers = {};
    headers[headerName] = token;
    return headers;
}

function saveContent(el) {

    var title = document.getElementById('title');

    if (!title.value) {
         alert("제목을 입력하세요.");
         return;
    }

    if (title.length > 35) {
        alert("제목은 " + 35 + "자 이내로 입력하세요.");
        form.title.focus();
        return false;
    }

    if (!quill || quill.getLength() == 1 || quill.getText().trim() == '') {
        alert("내용을 입력하세요.");
        return;
    }

    let action = '등록';
    if (el.dataset.url != '/board/write')
        action = '수정';

    fetch(el.dataset.url , {
        method: "POST",
        headers: Object.assign(
            { "Content-Type": "application/json" },
            csrfHeader()
        ),
        body: JSON.stringify({
            title: title.value,
            contents: quill.getContents().ops
        })
    })
    .then(function (res) { return res.json(); })
    .then(function (data) {
        if (data.result) {
            alert('게시글이' + action + '되었습니다');
            location.href = '/board/detail/' + data.message;
        } else {
            alert(data.message);
            location.href = '/board/write';
        }
    })
    .catch(function (error) {
        console.log(error);
        alert('게시글이' + action + '에 실패했습니다');
    });
}
*/