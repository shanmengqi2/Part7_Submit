import { useImperativeHandle, useState, forwardRef } from 'react'
import { Button, Collapse, Card } from 'react-bootstrap'

const Togglable = forwardRef((props, ref) => {
  const [visible, setVisible] = useState(false)
  useImperativeHandle(ref, () => {
    return { toggleVisibility }
  })

  const toggleVisibility = () => {
    setVisible(!visible)
  }

  return (
    <div>
      {!visible && (
        <Button
          variant="outline-primary"
          onClick={toggleVisibility}
          className="mb-3"
        >
          {props.buttonLabel}
        </Button>
      )}
      <Collapse in={visible}>
        <Card className="mb-3">
          <Card.Body>
            {props.children}
            <Button
              variant="outline-secondary"
              onClick={toggleVisibility}
              className="mt-3"
            >
              Cancel
            </Button>
          </Card.Body>
        </Card>
      </Collapse>
    </div>
  )
})

Togglable.displayName = 'Togglable'

export default Togglable
