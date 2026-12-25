import java.io.*;
import java.util.*;

public class Main {
    // chart is made of '.' (free) and 'X'. Return {count of choices, smallest first berth or -1}.
    static int[] familySpots(String chart, int c, int k) {
        int run = 0, total = 0, first = -1;
        for (int i = 0; i < chart.length(); i++) {
            if (i % c == 0) run = 0;
            run = chart.charAt(i) == '.' ? run + 1 : 0;  // viz: berth
            if (run >= k) {
                total++;
                if (first == -1) first = i - k + 2;
            }
        }
        return new int[] {total, first};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int c = in.nextInt();
        int k = in.nextInt();
        String chart = in.next();
        int[] answer = familySpots(chart, c, k);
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
