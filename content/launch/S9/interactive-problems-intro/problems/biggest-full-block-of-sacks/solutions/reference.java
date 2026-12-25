import java.io.*;
import java.util.*;

public class Main {
    static int asked = 0, ROWS, COLS;
    static int[] LEN;

    // 1 if there is a sack in row r, column c, else 0.
    static int ask(int r, int c) {
        if (++asked > ROWS + COLS || r < 1 || r > ROWS || c < 1 || c > COLS) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        return c <= LEN[r] ? 1 : 0;
    }

    // Return {largest size, smallest number of rows giving it}, or {0, 0}.
    static long[] biggestBlock(int R, int C) {
        long best = 0;
        int rows = 0, c = C;
        for (int r = 1; r <= R; r++) {
            while (c > 0 && ask(r, c) == 0) c--;
            long area = (long) r * c;  // viz: row
            if (area > best) {
                best = area;
                rows = r;
            }
        }
        return new long[] {best, rows};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        ROWS = in.nextInt();
        COLS = in.nextInt();
        LEN = new int[ROWS + 1];
        for (int i = 1; i <= ROWS; i++) LEN[i] = in.nextInt();
        long[] answer = biggestBlock(ROWS, COLS);
        System.out.println(answer[0] + " " + answer[1]);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
